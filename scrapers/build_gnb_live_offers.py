"""Build GNB app offers from matched live cards and readable official terms."""

import csv
import hashlib
from datetime import date, timedelta
import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CARDS = ROOT / "data/gnb_live_cards.json"
REVIEW = ROOT / "outputs/gnb_live_card_review.csv"
BASE_URL = "https://www.beneficiosbancognb.com.py/v2/beneficios/categorias/"

EXISTING = {148, 408, 598, 313, 73, 260, 543, 607}
EXCLUDE = {20, 157, 297}
WEEKDAYS = ("lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo")
DAY_PATTERN = r"lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados?|domingos?"


def compact(value):
    return re.sub(r"\s+", " ", str(value or "")).strip()


def category(title, summary):
    value = f"{title} {summary}".casefold()
    rules = [
        ("Combustible", ("petrobras", "petrochaco", "petrosur", "copetrol", "combustible", "estaciones de servicio")),
        ("Farmacias", ("farmacenter", "farmatotal", "farmalife", "farmavip", "farma", "farmacia", "drugstore", "dermocosmética", "isdin")),
        ("Supermercados", ("supermercado", "ahorramás", "jullito", "areté", "festa")),
        ("Gastronomía", ("gastronómica", "café", "restó", "bistro", "grill", "sushi", "poke", "restaurante", "burger king", "subway", "popeyes", "almacén fd", "asado benitez", "malandras")),
        ("Entretenimiento", ("cinemark", "cine", "padel", "gym", "sommelier")),
        ("Viajes", ("viajes", "travel", "safebag", "agencia", "aerolínea")),
        ("Vehículos", ("autocentro", "garden", "jeep", "automaq", "tonina", "taller", "cubierta", "neumático")),
        ("Tecnología", ("electrónica", "nissei", "cell", "compumarket", "gadget", "mercado digital")),
        ("Hogar y construcción", ("muebles", "hogar", "ferrex", "ferre", "jardín", "decoración")),
        ("Salud y belleza", ("spa", "peluquería", "belleza", "bienestar", "óptica", "clínica", "odontología")),
    ]
    # Match the fuel brand as a word: CompuMarket contains "puma".
    puma_fuel_brand = bool(re.search(r"\bpuma\b", value))
    for name, words in rules:
        if (name == "Combustible" and puma_fuel_brand) or any(word in value for word in words):
            return name
    return "Tiendas"


def benefit_bullets(value):
    return [compact(part) for part in re.split(r"\s*•\s*", value or "") if compact(part)]


def has_installments(value):
    return bool(re.search(r"\b\d{1,2}\s+cuotas?\s+sin\s+intereses\b", value, re.I))


def day_text(summary, conditions, benefit, installments):
    if installments and re.search(r"todos\s+los\s+d[ií]as", benefit, re.I):
        return "Todos los días"
    if re.search(r"jueves\s+y\s+viernes\s+de\s+la\s+tercera\s+semana", conditions, re.I):
        return "tercer jueves y viernes de cada mes"
    if re.search(r"beneficio\s+v[aá]lid[oa]\s+todos\s+los\s+d[ií]as", conditions, re.I):
        return "Todos los días"
    if installments:
        if re.search(r"cuotas?\s+sin\s+intereses.{0,45}todos\s+los\s+d[ií]as", conditions, re.I) or re.search(r"cuotas?\s+sin\s+intereses.{0,30}todos\s+los\s+d[ií]as", summary, re.I):
            return "Todos los días"
    else:
        if re.search(r"(?:descuento|reintegro).{0,65}todos\s+los\s+d[ií]as", conditions, re.I):
            return "Todos los días"

    relevant = summary.split("+")[0] if not installments else summary.rsplit("+", 1)[-1]
    relevant = f"{relevant} {benefit}"
    paired = re.search(rf"\b(primer|segundo|tercer|cuarto)\s+y\s+(primer|segundo|tercer|cuarto)\s+({DAY_PATTERN})\s+de\s+cada\s+mes", f"{relevant} {conditions}", re.I)
    if paired:
        first, second, weekday = paired.groups()
        return f"{first} {weekday} de cada mes y {second} {weekday} de cada mes"
    ordinal = re.search(rf"\b(?:primer|segundo|tercer|cuarto|[uú]ltimo)\s+(?:{DAY_PATTERN})(?:\s+y\s+(?:{DAY_PATTERN}))?\s+de\s+cada\s+mes", f"{relevant} {conditions}", re.I)
    if ordinal:
        return compact(ordinal.group(0))
    month_days = re.search(r"\b(?:del?\s+)?\d{1,2}\s+al\s+\d{1,2}\s+de\s+cada\s+mes", f"{relevant} {conditions}", re.I)
    if month_days:
        return compact(month_days.group(0))
    if re.search(r"todos\s+los\s+d[ií]as", relevant, re.I):
        return "Todos los días"
    day_range = re.search(rf"\b(?:de\s+)?({DAY_PATTERN})\s+a\s+({DAY_PATTERN})\b", relevant, re.I)
    if day_range:
        return compact(day_range.group(0))
    days = []
    for name in WEEKDAYS:
        plural = f"{name}s?" if name in {"sábado", "domingo"} else name
        if re.search(rf"\b{plural}\b", relevant, re.I):
            days.append(name)
    if days:
        return ", ".join(days)
    condition_lines = benefit_bullets(conditions)
    for line in condition_lines:
        if ("promoción" in line.casefold() or "beneficio" in line.casefold()) and ("aplica" in line.casefold() or "válida" in line.casefold()):
            if installments and "descuento" in line.casefold() and "cuotas" not in line.casefold():
                continue
            if not installments and "cuotas" in line.casefold() and "descuento" not in line.casefold():
                continue
            if re.search(r"todos\s+los\s+d[ií]as", line, re.I):
                return "Todos los días"
            found = [day for day in WEEKDAYS if day in line.casefold()]
            if found:
                return ", ".join(found)
    # GNB often states a shared schedule once in the card summary and then
    # lists each card/payment variant without repeating the day.
    summary_month_days = re.search(r"\b(?:del?\s+)?\d{1,2}\s+al\s+\d{1,2}\s+de\s+cada\s+mes", summary, re.I)
    if summary_month_days:
        return compact(summary_month_days.group(0))
    if re.search(r"\btodos\s+los\s+d[ií]as\b", summary, re.I):
        return "Todos los días"
    summary_range = re.search(rf"\b(?:de\s+)?({DAY_PATTERN})\s+a\s+({DAY_PATTERN})\b", summary, re.I)
    if summary_range:
        return compact(summary_range.group(0))
    summary_days = [day for day in WEEKDAYS if re.search(rf"\b{day}s?\b", summary, re.I)]
    if summary_days:
        return ", ".join(summary_days)
    if installments and "todos los días" in benefit.casefold():
        return "Todos los días"
    return "No especificado"


def dated_weekday_schedule(card):
    """Use a recurring schedule only if it exactly equals explicit dated windows."""
    months = {name: i for i, name in enumerate(('enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'), 1)}
    months['setiembre'] = 9
    windows = []
    pattern = rf"^Del (?:(?P<left>{DAY_PATTERN}) )?(?P<first>\d{{1,2}}) al (?:(?P<right>{DAY_PATTERN}) )?(?P<last>\d{{1,2}}) de (\w+) del? (\d{{4}})\.?$"
    for line in card.get('lines', []):
        match = re.fullmatch(pattern, compact(line), re.I)
        if not match:
            continue
        left, first, right, last, month, year = match.groups()
        try:
            start = date(int(year), months[month.casefold()], int(first))
            end = date(int(year), months[month.casefold()], int(last))
        except (KeyError, ValueError):
            return None
        if start > end or (left and WEEKDAYS[start.weekday()] != left.casefold()) or (right and WEEKDAYS[end.weekday()] != right.casefold()):
            return None
        windows.append((start, end))
    if not windows:
        return None
    start, end = min(x[0] for x in windows), max(x[1] for x in windows)
    if start.isoformat() != card.get('startDate') or end.isoformat() != card.get('endDate'):
        return None
    explicit = {a + timedelta(days=i) for a,b in windows for i in range((b-a).days+1)}
    weekdays = {d.weekday() for d in explicit}
    recurring = {start + timedelta(days=i) for i in range((end-start).days+1) if (start+timedelta(days=i)).weekday() in weekdays}
    if explicit != recurring:
        return None
    return ', '.join(WEEKDAYS[n] for n in sorted(weekdays)), f'Desde {start.isoformat()} hasta {end.isoformat()}'


def card_label(bullet):
    lower = bullet.casefold()
    premium = any(token in lower for token in ("black", "infinite", "metalcard", "platinum"))
    basic = any(token in lower for token in ("clásica", "clásicas", "oro", "classic"))
    if premium and not basic:
        if "metalcard" in lower and "black" not in lower:
            return "premium", "Metalcard Premier"
        if "black premier" in lower and "metalcard" not in lower and "black, " not in lower:
            return "premium", "Black Premier"
        if "mastercard black" in lower and "premier" not in lower:
            return "premium", "Black"
        return "premium", "Black / Premier"
    return "base", "Tarjetas elegibles"


def selected_conditions(conditions):
    selected = []
    for line in benefit_bullets(conditions):
        if re.search(r"\b(tope|m[ií]nimo|no aplica|no participan|excluid|solo|[uú]nic|qr|delivery|compras v[ií]a web)\b", line, re.I):
            selected.append(line)
    return selected[:6]


def verified_cards(bullet, card_id):
    if card_id == 297:
        return "Tarjetas de crédito Mastercard Clásica, Oro, Black, Black Premier y Metalcard Premier GNB"
    match = re.search(r"tarjetas?\s+de\s+cr[eé]dito\b.*?(?:del\s+Banco\s+GNB\s+Paraguay|GNB\s+Paraguay|[.;]|$)", bullet, re.I)
    if match:
        return compact(match.group(0)).strip(" .;, ")
    if re.search(r"tarjetas?\s+de\s+cr[eé]dito", bullet, re.I):
        return "Tarjetas de crédito GNB"
    return ""


def validate_source_pair(cards, review_rows, snapshot=None):
    """Never mix a refreshed review table with an older live card snapshot."""
    card_ids = [int(card["id"]) for card in cards]
    review_ids = [int(row["ID GNB"]) for row in review_rows]
    if len(set(card_ids)) != len(card_ids) or len(set(review_ids)) != len(review_ids):
        raise ValueError("GNB source pair has duplicate card IDs")
    missing = sorted(set(card_ids) - set(review_ids))
    extra = sorted(set(review_ids) - set(card_ids))
    if missing or extra:
        raise ValueError(f"GNB source pair out of sync: missing_review={missing}; review_only={extra}. Preserve published output and refresh both source artifacts together.")
    review = {int(row["ID GNB"]): row for row in review_rows}
    mismatched = [
        int(card["id"]) for card in cards
        if card.get("termsUrl") and review[int(card["id"])].get("URL bases") != card["termsUrl"]
    ]
    if mismatched:
        raise ValueError(f"GNB source pair terms URL mismatch: {sorted(mismatched)}")
    if snapshot and any(row.get("Fecha snapshot") != snapshot for row in review_rows):
        raise ValueError("GNB source pair snapshot timestamp mismatch; refresh both artifacts together")
    return review


def card_fingerprint(card):
    """Bind decisions to exact semantic page content, not a mutable card ID."""
    fields = {key: card.get(key) for key in
              ('id', 'title', 'startDate', 'endDate', 'miniDescription', 'lines', 'termsUrl')}
    return hashlib.sha256(json.dumps(fields, ensure_ascii=False, sort_keys=True).encode()).hexdigest()


def source_reviews():
    path = ROOT / 'data/gnb_source_reviews.json'
    return json.loads(path.read_text(encoding='utf-8'))['reviews'] if path.exists() else []


def matched_review(card, reviews):
    return next((review for review in reviews if review['id'] == card['id']
                 and review['card_sha256'] == card_fingerprint(card)), None)


def build_rows(blocked_card_ids=None):
    blocked_card_ids = set(blocked_card_ids or ())
    payload = json.loads(CARDS.read_text(encoding="utf-8"))
    cards = payload["cards"]
    with REVIEW.open(encoding="utf-8-sig", newline="") as handle:
        review_rows = list(csv.DictReader(handle))
    review = validate_source_pair(cards, review_rows, payload.get("checkedAt"))
    result = []
    issues = []
    reviews = source_reviews()
    for card in cards:
        card_id = card["id"]
        if card_id in blocked_card_ids:
            issues.append({'id': card_id, 'name': card['title'],
                           'reason': 'review_document_unverified',
                           'source_url': card.get('termsUrl')})
            continue
        if card_id in EXISTING or card_id in EXCLUDE:
            continue
        decision = matched_review(card, reviews)
        if decision and decision.get('exclude_reason'):
            issues.append({'id': card_id, 'name': card['title'],
                           'reason': decision['exclude_reason'], 'source_url': decision['source_url']})
            continue
        source = review[card_id]
        summary = compact(card.get("miniDescription"))
        conditions = compact(source["Condiciones PDF"])
        benefits = compact(source["Beneficio PDF"])
        validity = compact(source["Vigencia PDF"]) or f"Hasta {card['endDate']}"
        if decision and decision.get('benefits'):
            benefits = decision['benefits']
            conditions = decision['conditions']
        if card_id == 9:
            validity = "Desde 2026-10-14 hasta 2026-10-14"
        if card_id == 274:
            conditions += " La promoción aplica de lunes a sábados."
        if card_id == 377:
            validity = "Hasta 28 de noviembre de 2026. La ficha y el PDF difieren; se usa la fecha más temprana."
        if card_id == 662:
            conditions += " Aplica todos los días de la vigencia solamente a nombres o apellidos florales elegibles, con cédula física."

        bullets = benefit_bullets(benefits)
        offers = []
        for index, bullet in enumerate(bullets):
            quota = re.search(r"\b(?:hasta\s+)?(\d{1,2})\s+cuotas?\s+sin\s+intereses\b", bullet, re.I)
            rate = re.search(r"\b(?:hasta\s+)?(\d{1,3})\s*%\s*(?:de\s+)?(?:descuento|reintegro|off)\b", bullet, re.I)
            if quota:
                kind, label = card_label(bullet)
                offers.append((f"Hasta {quota.group(1)} cuotas sin intereses", bullet, True, kind, label, index))
            elif rate:
                pct = int(rate.group(1))
                if pct > 100:
                    continue
                word = "reintegro" if "reintegro" in rate.group(0).casefold() else "descuento"
                qr_bonus = re.search(r"\+\s*(\d{1,2})\s*%.*?\bQR\b", bullet, re.I)
                if qr_bonus:
                    kind, label = card_label(bullet)
                    bonus = int(qr_bonus.group(1))
                    other_rates = [
                        int(value) for value in re.findall(r"\b(\d{1,3})\s*%", bullet)
                        if int(value) not in {pct, bonus}
                    ]
                    physical = max(other_rates) if other_rates and max(other_rates) < pct else pct
                    total = max(pct, physical + bonus)
                    offers.append((f"{total}% de {word} con QR", bullet, False, kind, label, index * 10))
                    offers.append((f"{physical}% de {word} con tarjeta física", bullet, False, kind, label, index * 10 + 1))
                    continue
                qualifier = " con QR" if "qr" in bullet.casefold() and "tarjeta física" not in bullet.casefold() else ""
                kind, label = card_label(bullet)
                offers.append((f"{pct}% de {word}{qualifier}", bullet, False, kind, label, index))
        if not offers:
            if has_installments(summary):
                quota = re.search(r"(\d{1,2})\s+cuotas", summary, re.I)
                offers.append((f"Hasta {quota.group(1)} cuotas sin intereses", summary, True, "base", "Cuotas", 0))
            else:
                rate = re.search(r"\b(\d{1,3})\s*%", summary)
                if rate:
                    word = "reintegro" if "reintegro" in summary.casefold() else "descuento"
                    offers.append((f"{rate.group(1)}% de {word}", summary, False, "base", "Tarjetas elegibles", 0))
        if card_id == 266:
            offers = [
                ("50% de reintegro en 1 embalaje al mes", bullets[0], False, "premium", "Black", 0),
                ("50% de reintegro en 2 embalajes al mes", bullets[1], False, "premium", "Black Premier", 1),
                ("100% de descuento en hasta 2 embalajes al mes (sin costo)", bullets[2], False, "premium", "Metalcard Premier", 2),
            ]
        if card_id == 297:
            offers = [
                ("32% descuento en caja + 10% reintegro", "Medicamentos nacionales: 32% de descuento en caja más 10% de reintegro con Mastercard GNB.", False, "base", "Medicamentos nacionales", 0),
                ("17% descuento en caja + 10% reintegro", "Medicamentos importados: 17% de descuento en caja más 10% de reintegro con Mastercard GNB.", False, "base", "Medicamentos importados", 1),
                ("Hasta 12 cuotas sin intereses", bullets[-1], True, "base", "Cuotas", 2),
            ]
        if card_id == 662:
            offers = [("Hasta 60% descuento con nombre floral elegible", bullets[0], False, "base", "Born To Bloom", 0)]
        if not offers:
            issues.append({"id": card_id, "name": card["title"], "reason": "no_quantified_offer"})
            continue

        for variant_number, (benefit, bullet, installments, kind, label, index) in enumerate(offers):
            day = day_text(summary, conditions, bullet, installments)
            dated = dated_weekday_schedule(card)
            if dated and day == 'No especificado':
                day, validity = dated
            if day == "No especificado":
                source_schedule = compact(" ".join(card.get("lines", [])))
                has_explicit_schedule = bool(re.search(
                    rf"\b(?:{DAY_PATTERN}|todos\s+los\s+d[ií]as|\d{{1,2}}\s+al\s+\d{{1,2}}\s+de\s+cada\s+mes)\b",
                    source_schedule,
                    re.I,
                ))
                if card.get("category") == "Cuotas sin intereses" or not has_explicit_schedule:
                    day = "Todos los días"
            if card_id == 662:
                day = "Todos los días"
            if card_id == 638 and not installments:
                day = "del 17 al 20 de cada mes; últimos 3 días de cada mes"
            if decision and decision.get('validity'):
                day = decision.get('day', day)
                validity = decision['validity']
            if day == "No especificado":
                issues.append({"id": card_id, "name": card["title"], "reason": f"day_unknown_{index}"})
            caps = "; ".join(line for line in selected_conditions(conditions) if re.search(r"\b(tope|m[ií]nimo)\b", line, re.I))
            extra = selected_conditions(conditions)
            detail = ". ".join(part.rstrip(" .;,") for part in [bullet, *extra[:4]] if part.strip())
            if card_id == 377:
                detail += ". La ficha oficial termina el 28 de noviembre de 2026; el PDF indica el 28 de diciembre de 2026. Se usa la fecha más temprana hasta que GNB aclare la diferencia."
            branch = re.search(r"\bSucursal de (Asunci[oó]n|Ciudad del Este)\b", bullet, re.I)
            row = {
                "Comercio": compact(card["title"]),
                "Categoria": category(card["title"], summary),
                "Beneficio": benefit,
                "Dia": day,
                "Vigencia": validity,
                "Locales": f"{card['title']} - {branch.group(1)}" if branch else compact(card["title"]),
                "Montos": caps,
                "URL detalle": f"{BASE_URL}{card_id}",
                "Tarjetas verificadas": verified_cards(bullet, card_id),
                "Detalle": detail,
                "Variante": f"gnb-{card_id}-{variant_number}",
                "Tipo de variante": kind,
                "Etiqueta de variante": label,
                "Fin del período fuente": card["endDate"],
                "Últimos días del mes": 3 if card_id == 638 and not installments else "",
                "Advertencia de fuente": decision.get("warning", "") if decision else "",
            }
            if decision and decision.get('cap_conflict'):
                row['Montos'] = ''
                if installments:
                    row['Advertencia de fuente'] = ''
                    row['Detalle'] = '. '.join(part for part in detail.split('. ') if 'El beneficio combina' not in part)
            if decision and decision.get('cap_conflict') and not installments:
                row['Estado verificacion'] = 'unconfirmed'
                row['Texto original de la fuente'] = ' • '.join(card.get('lines', []))
            result.append(row)
    return result, issues


def main():
    rows, issues = build_rows()
    print(f"GNB live: {len(rows)} candidate offers from {len({row['URL detalle'] for row in rows})} cards; {len(issues)} issues")
    print(json.dumps(issues[:40], ensure_ascii=False))


if __name__ == "__main__":
    main()
