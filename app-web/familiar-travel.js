// Banco Familiar's official 2026 travel financing directory.
(function(root) {
  const source = "https://www.familiar.com.py/pdfs/promocionesybeneficios-aerolineas---viajes-bases-y-condiciones";
  const pdf = "https://cdn.prod.website-files.com/67dc13c0080579f362360a31/6afc3f836895d20f516d6cb4_ByC%20-%20Viajes%202026.pdf";
  const merchants = [
  [
    "meraki tour operador s a",
    {
      "name": "MERAKI TOUR OPERADOR S.A.",
      "scopes": [
        "22 DE SEPTIEMBRES ESQ. ELIGIO AYALA (ASUNCION)"
      ]
    }
  ],
  [
    "latam travel",
    {
      "name": "LATAM TRAVEL",
      "scopes": [
        "AV.MCAL.LOPEZ Y MAYOR RIVAROLA (ASUNCION)"
      ]
    }
  ],
  [
    "nsa terminal asu fac",
    {
      "name": "NSA-TERMINAL ASU-FAC",
      "scopes": [
        "TERMINAL DE OMNIBUS (ASUNCION)"
      ]
    }
  ],
  [
    "nsa plaza uruguaya",
    {
      "name": "NSA-PLAZA URUGUAYA",
      "scopes": [
        "MCAL.ESTIGARRIBIA Y ANTEQUERA (ASUNCION)"
      ]
    }
  ],
  [
    "nsa ferrocarril",
    {
      "name": "NSA-FERROCARRIL",
      "scopes": [
        "AV.MCAL.LOPEZ Y MEXICO (ASUNCION)"
      ]
    }
  ],
  [
    "nsa san martin",
    {
      "name": "NSA-SAN MARTIN",
      "scopes": [
        "AV.RCA.ARGENTINA C/ PASO DE PATRIA (ASUNCION)"
      ]
    }
  ],
  [
    "inter express",
    {
      "name": "INTER EXPRESS",
      "scopes": [
        "YEGROS 690 Y HERRERA (ASUNCION)"
      ]
    }
  ],
  [
    "intertours",
    {
      "name": "INTERTOURS",
      "scopes": [
        "CACERES ZORILLA 1037 C/PAPA JUAN XXIII (ASUNCION)"
      ]
    }
  ],
  [
    "sky courier internat",
    {
      "name": "SKY COURIER INTERNAT",
      "scopes": [
        "ESTRELLA 685 C/ OLEARY (ASUNCION)"
      ]
    }
  ],
  [
    "aries travel",
    {
      "name": "ARIES TRAVEL",
      "scopes": [
        "AZARA 3276 C/ KUBISTCHEK (ASUNCION)"
      ]
    }
  ],
  [
    "mundial tour",
    {
      "name": "MUNDIAL TOUR",
      "scopes": [
        "AV.MCAL.LOPEZ 706 E/ RCA.FRANCESA (ASUNCION)"
      ]
    }
  ],
  [
    "ag benkovics",
    {
      "name": "AG.BENKOVICS",
      "scopes": [
        "STA.MARGARITA DE JOUVILLE 450 (ASUNCION)"
      ]
    }
  ],
  [
    "elite travel",
    {
      "name": "ELITE TRAVEL",
      "scopes": [
        "O LEARY 997 ESQ. MANDUVIRA (ASUNCION)"
      ]
    }
  ],
  [
    "aventura viajes",
    {
      "name": "AVENTURA VIAJES",
      "scopes": [
        "PACHECO 4245 (ASUNCION)"
      ]
    }
  ],
  [
    "kontiki viajes",
    {
      "name": "KONTIKI VIAJES",
      "scopes": [
        "RI 4 CURUPAYTY 357 E/CAMPO CERVERA Y DR HAZLER (ASUNCION)"
      ]
    }
  ],
  [
    "mayara travel",
    {
      "name": "MAYARA TRAVEL",
      "scopes": [
        "AV.GRAL.SANTOS 486 C/ ESPAÑA (ASUNCION)"
      ]
    }
  ],
  [
    "assist card del py",
    {
      "name": "ASSIST CARD DEL PY.",
      "scopes": [
        "CERRO CORA E/MAYOR BULLO (ASUNCION)"
      ]
    }
  ],
  [
    "assist card",
    {
      "name": "ASSIST CARD",
      "scopes": [
        "CERRO CORA 2092 E MAYOR BULLO (ASUNCION)"
      ]
    }
  ],
  [
    "agyrsa",
    {
      "name": "AGYRSA",
      "scopes": [
        "RUIZ DIAZ DE MELGAJERO CASI ALBERTO SOUZA (ASUNCION)"
      ]
    }
  ],
  [
    "bethania viajes",
    {
      "name": "BETHANIA VIAJES",
      "scopes": [
        "15 DE AGOSTO 901 (ASUNCION)"
      ]
    }
  ],
  [
    "dtp tour operator",
    {
      "name": "DTP TOUR OPERATOR",
      "scopes": [
        "GRAL.BRUGUEZ 353 C/ MCAL.ESTIG (ASUNCION)"
      ]
    }
  ],
  [
    "dtp tours",
    {
      "name": "DTP TOURS",
      "scopes": [
        "GRAL.BRUGUEZ 353 (ASUNCION)"
      ]
    }
  ],
  [
    "mega viajes",
    {
      "name": "MEGA VIAJES",
      "scopes": [
        "CHOF.DEL CHACO 1010 C/ LAS PER (ASUNCION)"
      ]
    }
  ],
  [
    "palma travel",
    {
      "name": "PALMA TRAVEL",
      "scopes": [
        "SGTO.GAUTO 168 (ASUNCION)"
      ]
    }
  ],
  [
    "m g viajes",
    {
      "name": "M & G VIAJES",
      "scopes": [
        "PAI PEREZ 297 (ASUNCION)"
      ]
    }
  ],
  [
    "viaggi",
    {
      "name": "VIAGGI",
      "scopes": [
        "DR.MIGONE 1297 (ASUNCION)"
      ]
    }
  ],
  [
    "imperial agencia de viaje",
    {
      "name": "IMPERIAL AGENCIA DE VIAJE",
      "scopes": [
        "RCA DE COLOMBIA 733 (ASUNCION)"
      ]
    }
  ],
  [
    "almacen de viajes",
    {
      "name": "ALMACEN DE VIAJES",
      "scopes": [
        "AV.ESPAÑA C/TTE.SALDIVAR (ASUNCION)"
      ]
    }
  ],
  [
    "comdetur",
    {
      "name": "COMDETUR",
      "scopes": [
        "J.E.ESTIGARRIBIA 5238 (ASUNCION)"
      ]
    }
  ],
  [
    "kostas viajes",
    {
      "name": "KOSTAS VIAJES",
      "scopes": [
        "PITIANTUTA 689 C/ RCA.DE SIRIA (ASUNCION)"
      ]
    }
  ],
  [
    "maral turismo",
    {
      "name": "MARAL TURISMO",
      "scopes": [
        "AV.GRAL.SANTOS 605 Y J.DE SALA (ASUNCION)"
      ]
    }
  ],
  [
    "viatur",
    {
      "name": "VIATUR",
      "scopes": [
        "INTENDENTES MILITARES 632 (ASUNCION)"
      ]
    }
  ],
  [
    "coral turismo",
    {
      "name": "CORAL TURISMO",
      "scopes": [
        "LILLO Y BULNES (ASUNCION)"
      ]
    }
  ],
  [
    "cmp s a",
    {
      "name": "CMP S.A.",
      "scopes": [
        "AV.ARTIGAS 4145 C. TTE.DELGADO (ASUNCION)"
      ]
    }
  ],
  [
    "servi travel",
    {
      "name": "SERVI TRAVEL",
      "scopes": [
        "BRASIL 1068 C/ TTE.FARIÑA (ASUNCION)",
        "AVDA. BOGGIANI C. CAPITAN NUDELMANN- PASEO QUIMBAY (ASUNCION)"
      ]
    }
  ],
  [
    "royal viajes",
    {
      "name": "ROYAL VIAJES",
      "scopes": [
        "AV.AVIAD.DEL CHACO 3100-TORRE AVIADORES P.6 (ASUNCION)"
      ]
    }
  ],
  [
    "amitour",
    {
      "name": "AMITOUR",
      "scopes": [
        "CHOF.DEL CHACO 774 C/ PACHECO (ASUNCION)"
      ]
    }
  ],
  [
    "interviajes",
    {
      "name": "INTERVIAJES",
      "scopes": [
        "HERRERA 1588 Y PERU (ASUNCION)"
      ]
    }
  ],
  [
    "funtime turismo",
    {
      "name": "FUNTIME TURISMO",
      "scopes": [
        "JUAN XXIII 1713 Y G RIO (ASUNCION)"
      ]
    }
  ],
  [
    "bordon viajes",
    {
      "name": "BORDON VIAJES",
      "scopes": [
        "ITURBE 1499 Y LOMAS VALENTINAS (ASUNCION)"
      ]
    }
  ],
  [
    "global trading agenc",
    {
      "name": "GLOBAL TRADING-AGENC",
      "scopes": [
        "CESAR SAMANIEGO 1553 (ASUNCION)"
      ]
    }
  ],
  [
    "travelink",
    {
      "name": "TRAVELINK",
      "scopes": [
        "BRASILIA 1133 (ASUNCION)"
      ]
    }
  ],
  [
    "del rio s r l",
    {
      "name": "DEL RIO S.R.L.",
      "scopes": [
        "AV.PERU 402 (ASUNCION)"
      ]
    }
  ],
  [
    "ace tours",
    {
      "name": "ACE TOURS",
      "scopes": [
        "AV.MCAL.LOPEZ 5169 C/ D.ROA (ASUNCION)"
      ]
    }
  ],
  [
    "unitours",
    {
      "name": "UNITOURS",
      "scopes": [
        "HUMAITA 187 (ASUNCION)"
      ]
    }
  ],
  [
    "martin travel",
    {
      "name": "MARTIN TRAVEL",
      "scopes": [
        "DR. CIRILO CACERES ZORRILLA 1037 CASI PAPA JUAN XX (ASUNCION)"
      ]
    }
  ],
  [
    "boarding pass",
    {
      "name": "BOARDING PASS",
      "scopes": [
        "MALUTIN 345 C/ ANDRADE (ASUNCION)"
      ]
    }
  ],
  [
    "boarding pass viajes",
    {
      "name": "BOARDING PASS VIAJES",
      "scopes": [
        "MALUTIN 345 (ASUNCION)"
      ]
    }
  ],
  [
    "boarding itau disney",
    {
      "name": "BOARDING-ITAU/DISNEY",
      "scopes": [
        "MALUTIN 345 (ASUNCION)"
      ]
    }
  ],
  [
    "zeus viajes y serv",
    {
      "name": "ZEUS VIAJES Y SERV.",
      "scopes": [
        "25 DE MAYO 1467 C. AV.PERU (ASUNCION)"
      ]
    }
  ],
  [
    "giromundo",
    {
      "name": "GIROMUNDO",
      "scopes": [
        "AYALA V. 627 C/J.DE ZALAZAR (ASUNCION)"
      ]
    }
  ],
  [
    "palmas del sol",
    {
      "name": "PALMAS DEL SOL",
      "scopes": [
        "ESPAÑA 202 (ASUNCION)"
      ]
    }
  ],
  [
    "fast track travel",
    {
      "name": "FAST TRACK TRAVEL",
      "scopes": [
        "GRABADORES DEL CABICHUI 2712 (ASUNCION)"
      ]
    }
  ],
  [
    "exel turismo asu",
    {
      "name": "EXEL TURISMO-ASU",
      "scopes": [
        "15 DE AGOSTO Y SICILIA (ASUNCION)"
      ]
    }
  ],
  [
    "mapa trips py paraguay",
    {
      "name": "MAPA TRIPS PY PARAGUAY",
      "scopes": [
        "25 DE MAYO 341 ENTRE ITURBE Y CABALLERO (ASUNCION)"
      ]
    }
  ],
  [
    "terra nova operadora",
    {
      "name": "TERRA NOVA OPERADORA",
      "scopes": [
        "14 DE MAYO 1544 OF.102 (ASUNCION)"
      ]
    }
  ],
  [
    "origen consultores d",
    {
      "name": "ORIGEN CONSULTORES D",
      "scopes": [
        "MELVIN JOHNS 644 C. NUESTRA SENORA DEL CARMEN (ASUNCION)"
      ]
    }
  ],
  [
    "wow turismo",
    {
      "name": "WOW TURISMO",
      "scopes": [
        "MONTEVIDEO 415 C/ESTRELLA (ASUNCION)"
      ]
    }
  ],
  [
    "solymar turismo",
    {
      "name": "SOLYMAR TURISMO",
      "scopes": [
        "ASUNCION SUPER CENTRO L.239 (ASUNCION)"
      ]
    }
  ],
  [
    "mar viajes",
    {
      "name": "MAR VIAJES",
      "scopes": [
        "LILLO Y DR.B.CABALLERO (ASUNCION)"
      ]
    }
  ],
  [
    "universo turismo srl",
    {
      "name": "UNIVERSO TURISMO SRL",
      "scopes": [
        "AVIADORES DEL CHACO 3725 C JUEZ ENRIQUE PINO (ASUNCION)"
      ]
    }
  ],
  [
    "rr servicios y viajes",
    {
      "name": "RR SERVICIOS Y VIAJES",
      "scopes": [
        "COLON 2476 Y PORTUGAL (ASUNCION)"
      ]
    }
  ],
  [
    "agl travel agency",
    {
      "name": "AGL TRAVEL AGENCY",
      "scopes": [
        "IGUALDAD C. 3 DE FEBRERO (ASUNCION)"
      ]
    }
  ],
  [
    "punto viajes",
    {
      "name": "PUNTO VIAJES",
      "scopes": [
        "MONTEVIDEO 415 (ASUNCION)"
      ]
    }
  ],
  [
    "go travel s a",
    {
      "name": "GO TRAVEL S.A.",
      "scopes": [
        "AYALA VELAZQUEZ 717 C/ SIRIA (ASUNCION)"
      ]
    }
  ],
  [
    "nabil viajes",
    {
      "name": "NABIL VIAJES",
      "scopes": [
        "TTE. VICTOR HEYN 7323 CASI FRANCIS MORICES (ASUNCION)"
      ]
    }
  ],
  [
    "round trip",
    {
      "name": "ROUND TRIP",
      "scopes": [
        "AV.MCAL.LOPEZ 850 (ASUNCION)"
      ]
    }
  ],
  [
    "smart travel",
    {
      "name": "SMART TRAVEL",
      "scopes": [
        "25 DE MAYO 3620 (ASUNCION)"
      ]
    }
  ],
  [
    "viajocon",
    {
      "name": "VIAJOCON",
      "scopes": [
        "JUAN DE SALAZAR 795 ESQ. WASHINGTON (ASUNCION)"
      ]
    }
  ],
  [
    "deviaje turismo",
    {
      "name": "DEVIAJE TURISMO",
      "scopes": [
        "P.E.GOMEZ 480 C/P.J.M.ITURBE (ASUNCION)"
      ]
    }
  ],
  [
    "sunshine viajes",
    {
      "name": "SUNSHINE VIAJES",
      "scopes": [
        "AV.AVIAD.DEL CHACO-WTC TORRE 1 P.9 (ASUNCION)"
      ]
    }
  ],
  [
    "sevens travel",
    {
      "name": "SEVENS TRAVEL",
      "scopes": [
        "CRUZ DEL DEF.473 C/CHARLES DE (ASUNCION)"
      ]
    }
  ],
  [
    "travel center",
    {
      "name": "TRAVEL CENTER",
      "scopes": [
        "LILLO Y GRAL.ROGELIO BENITEZ 3099 (ASUNCION)"
      ]
    }
  ],
  [
    "consorcio travel",
    {
      "name": "CONSORCIO TRAVEL",
      "scopes": [
        "CRUZ DEL DEFENSOR 860 C SOUZA (ASUNCION)"
      ]
    }
  ],
  [
    "viaja con sol",
    {
      "name": "VIAJA CON SOL",
      "scopes": [
        "ELIGIO AYALA 988 C/ EE.UU. (ASUNCION)"
      ]
    }
  ],
  [
    "3b agencia de viajes",
    {
      "name": "3B AGENCIA DE VIAJES",
      "scopes": [
        "MILANO 531 (ASUNCION)"
      ]
    }
  ],
  [
    "tour doux",
    {
      "name": "TOUR DOUX",
      "scopes": [
        "SOCIEDAD 1007 (ASUNCION)"
      ]
    }
  ],
  [
    "consorcio aviation",
    {
      "name": "CONSORCIO AVIATION",
      "scopes": [
        "WASHINGTON 795 Y J.DE SALAZAR (ASUNCION)"
      ]
    }
  ],
  [
    "viamar viajes",
    {
      "name": "VIAMAR VIAJES",
      "scopes": [
        "ACA CARAYA 624 C/ 25 DE MAYO (ASUNCION)"
      ]
    }
  ],
  [
    "castelnovo company",
    {
      "name": "CASTELNOVO COMPANY",
      "scopes": [
        "B.CABALLERO 1652 C/SANTA TERESA (ASUNCION)"
      ]
    }
  ],
  [
    "agencia 33 mil pie",
    {
      "name": "AGENCIA 33 MIL PIE",
      "scopes": [
        "AV.MCAL LOPEZ 777 C/ TACUARY (ASUNCION)"
      ]
    }
  ],
  [
    "cia de aviacion pya sl",
    {
      "name": "CIA.DE AVIACION PYA-SL",
      "scopes": [
        "SENADOR LONG 515 C/ BERTONI (ASUNCION)"
      ]
    }
  ],
  [
    "alondra viajes",
    {
      "name": "ALONDRA VIAJES",
      "scopes": [
        "AV.BRASILIA 1335 (ASUNCION)"
      ]
    }
  ],
  [
    "ticket s a",
    {
      "name": "TICKET S.A.",
      "scopes": [
        "LUIS DE GRANADA 312 Y D.DE VEL (ASUNCION)"
      ]
    }
  ],
  [
    "javeve paraguay",
    {
      "name": "JAVEVE PARAGUAY",
      "scopes": [
        "REMBERTO GIMENEZ 189 C/ AV.AVI (ASUNCION)",
        "C.A.LOPEZ C/ AZARA (SAN LORENZO)"
      ]
    }
  ],
  [
    "viajes y lujos s r l",
    {
      "name": "VIAJES Y LUJOS S.R.L.",
      "scopes": [
        "A.SEIFERHELF Y GRAL.TORREANI VIERA (ASUNCION)"
      ]
    }
  ],
  [
    "destino travel",
    {
      "name": "DESTINO TRAVEL",
      "scopes": [
        "LILLO 2696 C/ DENIS ROA (ASUNCION)"
      ]
    }
  ],
  [
    "easy travel",
    {
      "name": "EASY TRAVEL",
      "scopes": [
        "VENEZUELA 593 C/ AV.ESPAÑA (ASUNCION)"
      ]
    }
  ],
  [
    "empresa de trans beato r gonzalez srl",
    {
      "name": "EMPRESA DE TRANS. BEATO R. GONZALEZ SRL",
      "scopes": [
        "TERMINAL DE OMNIBUS ASUNCION (ASUNCION)"
      ]
    }
  ],
  [
    "copa travel",
    {
      "name": "COPA TRAVEL",
      "scopes": [
        "15 DE AGOSTO 995 C MANDUVIRA (ASUNCION)"
      ]
    }
  ],
  [
    "expreso paraguay",
    {
      "name": "EXPRESO PARAGUAY",
      "scopes": [
        "ELIGIO AYALA 988 C/ EE.UU. (ASUNCION)"
      ]
    }
  ],
  [
    "expreso paraguay ter",
    {
      "name": "EXPRESO PARAGUAY-TER",
      "scopes": [
        "AV.FDO.DE LA MORA Y AV.RCA.ARG (ASUNCION)"
      ]
    }
  ],
  [
    "tlmp",
    {
      "name": "TLMP",
      "scopes": [
        "O'LEARY 650 C/ GRAL.DIAZ (ASUNCION)"
      ]
    }
  ],
  [
    "new adventures",
    {
      "name": "NEW ADVENTURES",
      "scopes": [
        "GRAL.AQUINO 1165 C/9 DE MARZO (ASUNCION)"
      ]
    }
  ],
  [
    "venom skydive store",
    {
      "name": "VENOM SKYDIVE STORE",
      "scopes": [
        "RI6.BOQUERON 724 C/ B.FERREIRA (ASUNCION)"
      ]
    }
  ],
  [
    "personal turismo",
    {
      "name": "PERSONAL TURISMO",
      "scopes": [
        "RCA. DE COLOMBIA 1061 C/BRASIL (ASUNCION)"
      ]
    }
  ],
  [
    "modo avion",
    {
      "name": "MODO AVION",
      "scopes": [
        "FLORIDA 1199 C CMDTE JOSE DOLORES MOLAS BARRIO JAR (ASUNCION)"
      ]
    }
  ],
  [
    "oasis viajes y turis",
    {
      "name": "OASIS VIAJES Y TURIS",
      "scopes": [
        "AV.E.AYALA 705 C/ AV.KUBITSCHE (ASUNCION)"
      ]
    }
  ],
  [
    "comtur s a",
    {
      "name": "COMTUR S.A.",
      "scopes": [
        "FRANCISCO ACUÑA DE FIGUEROA CASI YEGROS (ASUNCION)"
      ]
    }
  ],
  [
    "alto vuelo viajes",
    {
      "name": "ALTO VUELO VIAJES",
      "scopes": [
        "SAN ROQUE GONZALEZ Y C.CERVERA (ASUNCION)"
      ]
    }
  ],
  [
    "alto vuelo lealtad",
    {
      "name": "ALTO VUELO-LEALTAD",
      "scopes": [
        "SAN ROQUE GONZALEZ Y CAMPOS CERVERA (ASUNCION)"
      ]
    }
  ],
  [
    "apleno club de viajes",
    {
      "name": "APLENO CLUB DE VIAJES",
      "scopes": [
        "MALUTIN 4548 C. L.C.EXTRANJERA (ASUNCION)"
      ]
    }
  ],
  [
    "caba",
    {
      "name": "CABA",
      "scopes": [
        "AV.GRAL.SANTOS 858 C/ TTE.RUIZ (ASUNCION)"
      ]
    }
  ],
  [
    "caba autopista",
    {
      "name": "CABA-AUTOPISTA",
      "scopes": [
        "JUAN JOSE GOCIO C. SANTISIMA TRINIDAD (ASUNCION)"
      ]
    }
  ],
  [
    "catamaran aguas del paraguay",
    {
      "name": "CATAMARAN AGUAS DEL PARAGUAY",
      "scopes": [
        "AV.ASUNCION FLORES/PLAYA COSTANERA. (ASUNCION)"
      ]
    }
  ],
  [
    "emc holding s a",
    {
      "name": "EMC HOLDING S.A",
      "scopes": [
        "SENADOR LONG 687 C. LILLO (ASUNCION)"
      ]
    }
  ],
  [
    "viajes a medida",
    {
      "name": "VIAJES A MEDIDA",
      "scopes": [
        "GRAL GARAY N° 294 Y ANDRADE (ASUNCION)"
      ]
    }
  ],
  [
    "lorena alvarenga",
    {
      "name": "LORENA ALVARENGA",
      "scopes": [
        "EULOGIO ESTIGARRIBIA 5086 (ASUNCION)"
      ]
    }
  ],
  [
    "atlas viajes",
    {
      "name": "ATLAS VIAJES",
      "scopes": [
        "SHOPPING MCAL.LOPEZ (ASUNCION)"
      ]
    }
  ],
  [
    "consolid travel",
    {
      "name": "CONSOLID TRAVEL",
      "scopes": [
        "DR. CIRILO CACERES ZORRILLA (ASUNCION)"
      ]
    }
  ],
  [
    "julia liliana beconi",
    {
      "name": "JULIA LILIANA BECONI",
      "scopes": [
        "TEODORO S MONGELOS 3590 (ASUNCION)"
      ]
    }
  ],
  [
    "kingdom viajes",
    {
      "name": "KINGDOM VIAJES",
      "scopes": [
        "SUCRE 2557 C/ CARDENAL ROIG (ASUNCION)"
      ]
    }
  ],
  [
    "panorama viajes",
    {
      "name": "PANORAMA VIAJES",
      "scopes": [
        "DR. MORRA 720 ENTRE LILLO Y TTE. VERA (ASUNCION)"
      ]
    }
  ],
  [
    "one travel",
    {
      "name": "ONE TRAVEL",
      "scopes": [
        "DOCTOR TORIBIO PACHECO 4542 CASI GUILLERMO SARAVI (ASUNCION)"
      ]
    }
  ],
  [
    "interlatina paraguay",
    {
      "name": "INTERLATINA PARAGUAY",
      "scopes": [
        "SENADOR LONG 505 ESQ. MOISES BERTONI (ASUNCION)"
      ]
    }
  ],
  [
    "costa cruceros",
    {
      "name": "COSTA CRUCEROS",
      "scopes": [
        "N.S.DEL CARMEN Y AV.SAN MARTIN (ASUNCION)",
        "11 DE SETIEMBRE C/AV.LUIS MARIA ARGAÑA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "destination travel service srl",
    {
      "name": "DESTINATION TRAVEL SERVICE SRL",
      "scopes": [
        "POZO FAVORITO 1910 CASI TTE GARAY (ASUNCION)"
      ]
    }
  ],
  [
    "serviajeros",
    {
      "name": "SERVIAJEROS",
      "scopes": [
        "BRASIL 1065 C/ RCA. DE COLOMBIA (ASUNCION)"
      ]
    }
  ],
  [
    "viajemos py",
    {
      "name": "VIAJEMOS PY",
      "scopes": [
        "CORONEL BASUALDO 420 C/ SARGENTO BENITEZ (ASUNCION)"
      ]
    }
  ],
  [
    "aldareps commercial tours",
    {
      "name": "ALDAREPS COMMERCIAL TOURS",
      "scopes": [
        "CALLE ANDRADE E/ DR MORRA Y SENADOR LONG 1366 (ASUNCION)"
      ]
    }
  ],
  [
    "staypy",
    {
      "name": "STAYPY",
      "scopes": [
        "DR.CAMACHO DURE 130 (ASUNCION)"
      ]
    }
  ],
  [
    "machu picchu",
    {
      "name": "MACHU PICCHU",
      "scopes": [
        "CHARLES DE GAULLE 645 C. PACHECO (ASUNCION)"
      ]
    }
  ],
  [
    "bon voyage tour",
    {
      "name": "BON VOYAGE TOUR",
      "scopes": [
        "SAN FRANCISCO 1079 C/ CONCORDIA (ASUNCION)"
      ]
    }
  ],
  [
    "dejavu agencia de viajes",
    {
      "name": "DEJAVU AGENCIA DE VIAJES",
      "scopes": [
        "TTE.ANDINO 2990 Y AV.SACRAMENTO (ASUNCION)"
      ]
    }
  ],
  [
    "vs viajes y servicios",
    {
      "name": "VS VIAJES Y SERVICIOS",
      "scopes": [
        "DOCTOR LUIS DE GASPARI 3177 (ASUNCION)"
      ]
    }
  ],
  [
    "flybondi",
    {
      "name": "FLYBONDI",
      "scopes": [
        "B.CONSTANT 624 Y 15 DE AGOSTO (ASUNCION)"
      ]
    }
  ],
  [
    "block travel services group s a",
    {
      "name": "BLOCK TRAVEL SERVICES GROUP S.A",
      "scopes": [
        "MCAL ESTIGARRIBIA 3254 (ASUNCION)"
      ]
    }
  ],
  [
    "jq city tour",
    {
      "name": "JQ CITY TOUR",
      "scopes": [
        "ZANOTTI CAVAZZONI Y AV.MCAL.LOPEZ (ASUNCION)"
      ]
    }
  ],
  [
    "believe viajes",
    {
      "name": "BELIEVE VIAJES",
      "scopes": [
        "18 DE JULIO 2732 C. AV.GRAL.SANTOS (ASUNCION)"
      ]
    }
  ],
  [
    "jaha py",
    {
      "name": "JAHA PY",
      "scopes": [
        "MEXICO 764 C. YEGROS (ASUNCION)"
      ]
    }
  ],
  [
    "mevuelo com",
    {
      "name": "MEVUELO.COM",
      "scopes": [
        "LILLO 1778 Y DR.MORRA (ASUNCION)"
      ]
    }
  ],
  [
    "turismo orientales",
    {
      "name": "TURISMO ORIENTALES",
      "scopes": [
        "PAI PEREZ 1753 CASI GUATEMALA (ASUNCION)"
      ]
    }
  ],
  [
    "orbes turismo",
    {
      "name": "ORBES TURISMO",
      "scopes": [
        "CERRO CORA N 952 C EE.UU (ASUNCION)"
      ]
    }
  ],
  [
    "my mabu mvc",
    {
      "name": "MY MABU MVC",
      "scopes": [
        "SHOPPING PASEO LA GALERIA STAND 2 NIVEL 3000 (ASUNCION)"
      ]
    }
  ],
  [
    "my mabu condominio prestige",
    {
      "name": "MY MABU CONDOMINIO PRESTIGE",
      "scopes": [
        "AVENIDA STA TERESA PASEO LA GALERIA NIVEL 1000 (ASUNCION)"
      ]
    }
  ],
  [
    "volare",
    {
      "name": "VOLARE",
      "scopes": [
        "AV.ARTIGAS 3512 (ASUNCION)"
      ]
    }
  ],
  [
    "air travel py",
    {
      "name": "AIR TRAVEL PY",
      "scopes": [
        "CORONEL LIRIO 1883 E MELO DE PORTUGAL Y LAZARO RIV (ASUNCION)"
      ]
    }
  ],
  [
    "382 outsourcing sa",
    {
      "name": "382 OUTSOURCING SA",
      "scopes": [
        "DR EULOGIO ESTIGARRIBIA 5238 (ASUNCION)"
      ]
    }
  ],
  [
    "lets travel",
    {
      "name": "LETS TRAVEL",
      "scopes": [
        "DR EMILIO HASSLER ESQ ROQUE GONZALEZ DE SANTACRUZ (ASUNCION)"
      ]
    }
  ],
  [
    "black travel service group",
    {
      "name": "BLACK TRAVEL SERVICE GROUP",
      "scopes": [
        "AVDA AVIADORES DEL CHACO N 2581 (ASUNCION)"
      ]
    }
  ],
  [
    "club vacacional yotau s r l",
    {
      "name": "CLUB VACACIONAL YOTAU S.R.L",
      "scopes": [
        "TENIENTE 1RO RAMON GASPAR ZABALA (ASUNCION)"
      ]
    }
  ],
  [
    "nos vamos",
    {
      "name": "NOS VAMOS",
      "scopes": [
        "GUIDO SPANO 2020 C. BELGICA (ASUNCION)"
      ]
    }
  ],
  [
    "live traveling",
    {
      "name": "LIVE TRAVELING",
      "scopes": [
        "SAN FRANCISCO 1275 (ASUNCION)"
      ]
    }
  ],
  [
    "intermac assistance paraguay",
    {
      "name": "INTERMAC ASSISTANCE PARAGUAY",
      "scopes": [
        "TENIENTE FELIX CANETE MINO 1683 (ASUNCION)"
      ]
    }
  ],
  [
    "360 viajes",
    {
      "name": "360 VIAJES",
      "scopes": [
        "JULIO CORREA 143 C MOLAS LOPEZ (ASUNCION)"
      ]
    }
  ],
  [
    "travel manager",
    {
      "name": "TRAVEL MANAGER",
      "scopes": [
        "LEGION CIVIL EXTRANJERA Y CAP JUAN GENARO LAFRANCO (ASUNCION)"
      ]
    }
  ],
  [
    "pulquipack",
    {
      "name": "PULQUIPACK",
      "scopes": [
        "TERMINAL DE OMNIBUS ASUNCION (ASUNCION)"
      ]
    }
  ],
  [
    "volare srl",
    {
      "name": "VOLARE SRL",
      "scopes": [
        "ARTIGAS 3512 (ASUNCION)"
      ]
    }
  ],
  [
    "pata de buey",
    {
      "name": "PATA DE BUEY",
      "scopes": [
        "CAMPOS CERVERA Y CHARLES DE GUALLE 7321 (ASUNCION)"
      ]
    }
  ],
  [
    "universal viajes",
    {
      "name": "UNIVERSAL VIAJES",
      "scopes": [
        "PARAPITI 1141 (ASUNCION)"
      ]
    }
  ],
  [
    "fortaleza viajes",
    {
      "name": "FORTALEZA VIAJES",
      "scopes": [
        "GRAL. AQUINO ESQUINA GUSTAVO 1 (ASUNCION)"
      ]
    }
  ],
  [
    "ag expreso guarani",
    {
      "name": "AG.EXPRESO GUARANI",
      "scopes": [
        "J.M.FRUTOS (CAAGUAZU)"
      ]
    }
  ],
  [
    "ben cros viajes",
    {
      "name": "BEN CROS VIAJES",
      "scopes": [
        "15 DE AGOSTO Y DELFIN CHAMORRO (CAAGUAZU)"
      ]
    }
  ],
  [
    "agencia lumen",
    {
      "name": "AGENCIA LUMEN",
      "scopes": [
        "JUAN MANUEL FRUTOS C/15 DE AGOSTO (CAAGUAZU)"
      ]
    }
  ],
  [
    "agencia rotonda",
    {
      "name": "AGENCIA ROTONDA",
      "scopes": [
        "JUAN MANUEL FRUTOS CASI AVENIDA GRAL CABALLERO (CAAGUAZU)"
      ]
    }
  ],
  [
    "vamos tour paraguay",
    {
      "name": "VAMOS TOUR PARAGUAY",
      "scopes": [
        "RUTA MCAL JOSE FELIX ESTIGARRIBIA RUTA 2 KM 24 (CAPIATA)"
      ]
    }
  ],
  [
    "jz viajes",
    {
      "name": "JZ VIAJES",
      "scopes": [
        "CAPITAN BARRETO 241 (CAPIATA)"
      ]
    }
  ],
  [
    "fr travel and tours",
    {
      "name": "FR TRAVEL AND TOURS",
      "scopes": [
        "SHOPPING VENDOME P.4 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "nsa cde km 3 5 salon",
    {
      "name": "NSA-CDE KM.3.5 SALON",
      "scopes": [
        "KM.3.5-BARRIO PABLO ROJAS (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "nsa cde km 16 intercomb",
    {
      "name": "NSA-CDE KM.16 INTERCOMB.",
      "scopes": [
        "G.R.DE FRANCIA KM.16 C/ CALLE16- ACARAY (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "sion viajes",
    {
      "name": "SION VIAJES",
      "scopes": [
        "PAMPLIEGA 338 C PAI PEREZ (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "sion viajes cde 2",
    {
      "name": "SION VIAJES-CDE 2",
      "scopes": [
        "PALO SANTOS C/ LOS NARANJOS (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "trips",
    {
      "name": "TRIPS",
      "scopes": [
        "PASO PUCU C/ AV.B.CABALLERO (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "elatur",
    {
      "name": "ELATUR",
      "scopes": [
        "E.A.GARAY (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "adshey turismo",
    {
      "name": "ADSHEY TURISMO",
      "scopes": [
        "ADRIAN JARA Y CURUPAYTY (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "alpatur",
    {
      "name": "ALPATUR",
      "scopes": [
        "AV.ROGELIO BENITEZ Y CAP.BRIZU (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "turismo del este",
    {
      "name": "TURISMO DEL ESTE",
      "scopes": [
        "EDIFICIO OMNI CENTER P.8 S-D (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "lleva viajes",
    {
      "name": "LLEVA VIAJES",
      "scopes": [
        "SHOPPING JESUITICAS PLAZA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "lleva tour operator s3",
    {
      "name": "LLEVA TOUR OPERATOR S3",
      "scopes": [
        "SHOPPING DEL ESTE (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "maget tour",
    {
      "name": "MAGET TOUR",
      "scopes": [
        "MANZANA I LOTE 16 AREA 3 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "ama transporte y turismo",
    {
      "name": "AMA TRANSPORTE Y TURISMO",
      "scopes": [
        "PAI PEREZ Y BOQUERON (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "sky travel",
    {
      "name": "SKY TRAVEL",
      "scopes": [
        "AREA 1-M.J L.9 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "on travel planners",
    {
      "name": "ON TRAVEL PLANNERS",
      "scopes": [
        "AV.CAP.DEL PUERTO (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "landing travel",
    {
      "name": "LANDING TRAVEL",
      "scopes": [
        "SUPERCARRETERA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "sol caribe",
    {
      "name": "SOL CARIBE",
      "scopes": [
        "AREA 1 M28 L.10-FRENTE A LA COOP.UNIVERSITARIA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "viva la vida",
    {
      "name": "VIVA LA VIDA",
      "scopes": [
        "AV.ROGELIO BENITEZ C/L.VALENTI (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "vuela viajes turismo",
    {
      "name": "VUELA VIAJES TURISMO",
      "scopes": [
        "ISLA POI-AREA 3 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "el chai viajes y tur",
    {
      "name": "EL CHAI VIAJES Y TUR",
      "scopes": [
        "AV.SAN BLAS 1626 C/ RUTA INTL (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "concordia turismo y eventos",
    {
      "name": "CONCORDIA TURISMO Y EVENTOS",
      "scopes": [
        "AVDA ADRIAN JARA C/ PAMPLIEGA (CIUDAD DEL ESTE)",
        "AVENIDA ADRIAN JARA CASI PAMPLIEGA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "central de viajes",
    {
      "name": "CENTRAL DE VIAJES",
      "scopes": [
        "SHOPPING ARENA PB (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "jahapa",
    {
      "name": "JAHAPA",
      "scopes": [
        "SHOPPING JARDIN P.2 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "imbuya agencia de experiencias",
    {
      "name": "IMBUYA AGENCIA DE EXPERIENCIAS",
      "scopes": [
        "4 DE JULIO 978 BARRIO OBRERO (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "global turismo",
    {
      "name": "GLOBAL TURISMO",
      "scopes": [
        "PAMPLIEGA C/ PAI PEREZ (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "donde quieras",
    {
      "name": "DONDE QUIERAS",
      "scopes": [
        "AV DR BLAS GARAY Y AGUSTIN BARBOZA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "be aqui alli y en todas partes",
    {
      "name": "BE AQUI ALLI Y EN TODAS PARTES",
      "scopes": [
        "E.A.GARAY Y LOMAS VALENTINAS (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "stock travel",
    {
      "name": "STOCK TRAVEL",
      "scopes": [
        "SUPER CARRETERA ITAIPU C/ MCAL LOPEZ (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "open travel",
    {
      "name": "OPEN TRAVEL",
      "scopes": [
        "AV. CAMPO VIA (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "top travel",
    {
      "name": "TOP TRAVEL",
      "scopes": [
        "RUTA 7 ATRAS DE DIGROBERT (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "modo vuelo",
    {
      "name": "MODO VUELO",
      "scopes": [
        "AV.CAMPO VIA-EDF.CIELO (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "vuela viajes turismo y negocios",
    {
      "name": "VUELA VIAJES TURISMO Y NEGOCIOS",
      "scopes": [
        "ISLA POI Y DEL CARMEN MANZANA T LOTE 10 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "acci travel",
    {
      "name": "ACCI TRAVEL",
      "scopes": [
        "KM 4 DENTRO DE SUPERMERCADO GRAN VIA 1111 (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "nsa oviedo ag",
    {
      "name": "NSA-OVIEDO AG.",
      "scopes": [
        "MCAL.ESTIGARRIBIA 1624 (CORONEL OVIEDO)"
      ]
    }
  ],
  [
    "aero atlantis",
    {
      "name": "AERO ATLANTIS",
      "scopes": [
        "TUYUTI Y ROBERTO GONZALEZ (CORONEL OVIEDO)"
      ]
    }
  ],
  [
    "emas travel",
    {
      "name": "EMAS TRAVEL",
      "scopes": [
        "C.A.LOPEZ C. TTE.ROJAS SILVA (CORONEL OVIEDO)"
      ]
    }
  ],
  [
    "dtp tours enc",
    {
      "name": "DTP TOURS-ENC",
      "scopes": [
        "MCAL.ESTIGARRIBIA C/ CURUPAYTY (ENCARNACION)"
      ]
    }
  ],
  [
    "atriz pass",
    {
      "name": "ATRIZ PASS",
      "scopes": [
        "VILLARRICA 442 C/ MCAL.ESTIGARRIBIA (ENCARNACION)"
      ]
    }
  ],
  [
    "exel turismo enc",
    {
      "name": "EXEL TURISMO-ENC",
      "scopes": [
        "T.R.PEREIRA C/ MAL.ESTIGARRIBI (ENCARNACION)"
      ]
    }
  ],
  [
    "fans club travel",
    {
      "name": "FANS CLUB TRAVEL",
      "scopes": [
        "CERRO CORA 370 (ENCARNACION)"
      ]
    }
  ],
  [
    "carlota stockar",
    {
      "name": "CARLOTA STOCKAR",
      "scopes": [
        "J.L.MALLORQUIN 1238 (ENCARNACION)"
      ]
    }
  ],
  [
    "arai pora viajes y t",
    {
      "name": "ARAI PORA-VIAJES Y T",
      "scopes": [
        "GRAL.ARTIGAS C/PADRE KREUSSER (ENCARNACION)"
      ]
    }
  ],
  [
    "expreso paraguay enc",
    {
      "name": "EXPRESO PARAGUAY-ENC",
      "scopes": [
        "MCAL.ESTIGARRIBIA C/ GRAL.CABA (ENCARNACION)"
      ]
    }
  ],
  [
    "el dorado turismo",
    {
      "name": "EL DORADO TURISMO",
      "scopes": [
        "MCAL.ESTIGARRIBIA 951 C/CURUPA (ENCARNACION)"
      ]
    }
  ],
  [
    "doble a acuna alliance",
    {
      "name": "DOBLE A ACUÑA ALLIANCE",
      "scopes": [
        "COSTANERA PADRE BOLIK-H.SAVOY (ENCARNACION)"
      ]
    }
  ],
  [
    "viaja mas",
    {
      "name": "VIAJA MAS",
      "scopes": [
        "IRRAZABAL Y CAPELLAN MOLAS (ENCARNACION)"
      ]
    }
  ],
  [
    "jesuita agencia de viajes",
    {
      "name": "JESUITA AGENCIA DE VIAJES",
      "scopes": [
        "VILLARICA C. AV.COSTANERA (ENCARNACION)"
      ]
    }
  ],
  [
    "edt viajes y servicios",
    {
      "name": "EDT VIAJES Y SERVICIOS",
      "scopes": [
        "AVDA IRRAZABAL C 14 DE MAYO (ENCARNACION)"
      ]
    }
  ],
  [
    "estrella del sur transp y turismo s a",
    {
      "name": "ESTRELLA DEL SUR TRANSP Y TURISMO S.A",
      "scopes": [
        "DISTRITO DE TOMAS ROMERO PEREIRA AVD IRRAZABAL (ENCARNACION)"
      ]
    }
  ],
  [
    "viajas mas",
    {
      "name": "VIAJAS MAS",
      "scopes": [
        "CAPELLAN MOLAS (ENCARNACION)"
      ]
    }
  ],
  [
    "yeruti viajes",
    {
      "name": "YERUTI VIAJES",
      "scopes": [
        "PEDRO GETTO 99 (FERNANDO DE LA MORA)"
      ]
    }
  ],
  [
    "vectur",
    {
      "name": "VECTUR",
      "scopes": [
        "CORRALES 527 (FERNANDO DE LA MORA)"
      ]
    }
  ],
  [
    "grupo sens",
    {
      "name": "GRUPO SENS",
      "scopes": [
        "MAGALLANES 915 (FERNANDO DE LA MORA)"
      ]
    }
  ],
  [
    "jaha viajes",
    {
      "name": "JAHA VIAJES",
      "scopes": [
        "ACA YUA C/INGAVI (FERNANDO DE LA MORA)"
      ]
    }
  ],
  [
    "alas al viento",
    {
      "name": "ALAS AL VIENTO",
      "scopes": [
        "LOMAS VALENTINAS C/SGTO GONZALEZ (FERNANDO DE LA MORA)"
      ]
    }
  ],
  [
    "de lo alto traslados y turismo",
    {
      "name": "DE LO ALTO TRASLADOS Y TURISMO",
      "scopes": [
        "F.R.MORENO 616 C. MA.FELICIDAD GONZALEZ (FERNANDO DE LA MORA)"
      ]
    }
  ],
  [
    "no limit tour",
    {
      "name": "NO LIMIT TOUR",
      "scopes": [
        "SANDRA 129 (FILADELFIA)"
      ]
    }
  ],
  [
    "sol tour viajes",
    {
      "name": "SOL TOUR VIAJES",
      "scopes": [
        "CALLE DOMINGO MARTINEZ DE IRALA 124 (GUARAMBARE)"
      ]
    }
  ],
  [
    "vacaciones y negocio",
    {
      "name": "VACACIONES Y NEGOCIO",
      "scopes": [
        "JACARANDA C. JANDADAS (HERNANDARIAS)"
      ]
    }
  ],
  [
    "voyvengo viajes",
    {
      "name": "VOYVENGO VIAJES",
      "scopes": [
        "AV. ACOSTA ÑU 140 C/ GRAL. GENEZ (HERNANDARIAS)"
      ]
    }
  ],
  [
    "frontur viajes",
    {
      "name": "FRONTUR VIAJES",
      "scopes": [
        "DR.EDUARDO FRANCIA C/GABRIEL CASACCIA (HERNANDARIAS)"
      ]
    }
  ],
  [
    "distravel turismo",
    {
      "name": "DISTRAVEL TURISMO",
      "scopes": [
        "AV.BRASIL C/SUPERCARRETERA ITAIPU (HERNANDARIAS)"
      ]
    }
  ],
  [
    "caesars travel",
    {
      "name": "CAESARS TRAVEL",
      "scopes": [
        "AUGUSTO ROA BASTOS C/ M.O.GUER (HERNANDARIAS)"
      ]
    }
  ],
  [
    "fertravel",
    {
      "name": "FERTRAVEL",
      "scopes": [
        "AV.COSTANERA C/ SUPERCARRETERA (HERNANDARIAS)"
      ]
    }
  ],
  [
    "arkatur turismo",
    {
      "name": "ARKATUR TURISMO",
      "scopes": [
        "AV.PARANA (HERNANDARIAS)",
        "RUTA VI CENTRO (SANTA RITA)"
      ]
    }
  ],
  [
    "frt operadora",
    {
      "name": "FRT OPERADORA",
      "scopes": [
        "AVDA. MANUEL ORTIZ GUERRERO C/ GABRIEL CASSACIA (HERNANDARIAS)"
      ]
    }
  ],
  [
    "el viajero turismo",
    {
      "name": "EL VIAJERO TURISMO",
      "scopes": [
        "AV.HNOS.SCHOLLER Y LAS ACACIAS (HOHENAU)"
      ]
    }
  ],
  [
    "mbarete aventour",
    {
      "name": "MBARETE AVENTOUR",
      "scopes": [
        "INDEPENDENCIA NACIONAL 711 CASI MCAL ESTIGARRIBI (ITA)"
      ]
    }
  ],
  [
    "maxi travel",
    {
      "name": "MAXI TRAVEL",
      "scopes": [
        "AV.REPUBLICA ARGENTINA E/KOETI (LAMBARE)",
        "RCA ARGENTINA E/KOETI (LAMBARE)"
      ]
    }
  ],
  [
    "e m traslado",
    {
      "name": "E.M.TRASLADO",
      "scopes": [
        "AV.AVIAD.DEL CHACO 2060 E/BELG (LAMBARE)"
      ]
    }
  ],
  [
    "mb tour",
    {
      "name": "MB-TOUR",
      "scopes": [
        "JUAN LEON MALLORQUIN 1341 (LAMBARE)"
      ]
    }
  ],
  [
    "yo viajo uveih",
    {
      "name": "YO VIAJO-UVEIH",
      "scopes": [
        "RIO APA C/ LIMA (LAMBARE)"
      ]
    }
  ],
  [
    "nsa sup pueblo",
    {
      "name": "NSA-SUP.PUEBLO",
      "scopes": [
        "SCOUT 706-ZARATE ISLA (LUQUE)"
      ]
    }
  ],
  [
    "logistica central",
    {
      "name": "LOGISTICA CENTRAL",
      "scopes": [
        "GUILLERMO LEOZ 6510 Y MOISES BERTONI (LUQUE)"
      ]
    }
  ],
  [
    "cia de aviacion pya aero",
    {
      "name": "CIA.DE AVIACION PYA- AERO",
      "scopes": [
        "AEROPUERTO INTERNACIONAL (LUQUE)"
      ]
    }
  ],
  [
    "campamento 77",
    {
      "name": "CAMPAMENTO 77",
      "scopes": [
        "RANCHO GRANDE 1135 C/J.M.DELGADO (LUQUE)"
      ]
    }
  ],
  [
    "avianca aeropuerto asuncion",
    {
      "name": "AVIANCA AEROPUERTO ASUNCION",
      "scopes": [
        "AEROPUERTO INTERNACIONAL SILVIO PETIROSI 3ER NIVEL (LUQUE)"
      ]
    }
  ],
  [
    "aeromax sa",
    {
      "name": "AEROMAX SA",
      "scopes": [
        "AV AUTOPISTA SILVIO PETTRIROSSI N 411 (LUQUE)"
      ]
    }
  ],
  [
    "ar soluciones",
    {
      "name": "AR SOLUCIONES",
      "scopes": [
        "10 DE AGOSTO C CAPITAN INSFRAN (LUQUE)"
      ]
    }
  ],
  [
    "p y r paraguay",
    {
      "name": "P Y R PARAGUAY",
      "scopes": [
        "AV.MA.AXILIADORA Y PETTIROSSI (MARIA AUXILIADORA)"
      ]
    }
  ],
  [
    "reljuv tours",
    {
      "name": "RELJUV TOURS",
      "scopes": [
        "RUTA 8 BLAS GARAY C/ MCAL LOPEZ (MBOCAJATY)"
      ]
    }
  ],
  [
    "marvic",
    {
      "name": "MARVIC",
      "scopes": [
        "TTE.DERLIS CACERES C/GRAL.DIAZ (PARAGUARI)"
      ]
    }
  ],
  [
    "turismo mile",
    {
      "name": "TURISMO MILE",
      "scopes": [
        "EUSEBIO AYALA CASI CARLOS DOMINGUEZ (PEDRO JUAN CABALLERO)"
      ]
    }
  ],
  [
    "paseo 14 y medio",
    {
      "name": "PASEO 14 Y MEDIO",
      "scopes": [
        "MCAL ESTIGARRIBIA Y VIRGEN DE LUJAN (SAN LORENZO)"
      ]
    }
  ],
  [
    "group tours",
    {
      "name": "GROUP TOURS",
      "scopes": [
        "M.ORTIZ GUERRERO 723 C/GARIBALDO (SAN LORENZO)"
      ]
    }
  ],
  [
    "rane tour",
    {
      "name": "RANE TOUR",
      "scopes": [
        "AV.STA.RITA (SANTA RITA)"
      ]
    }
  ],
  [
    "maga viajes",
    {
      "name": "MAGA VIAJES",
      "scopes": [
        "CALLE PALMAS (SANTA RITA)"
      ]
    }
  ],
  [
    "zimmer turismo",
    {
      "name": "ZIMMER TURISMO",
      "scopes": [
        "AVDA IMIGRANTES SANTA ROSA (SANTA ROSA DEL MONDAY)"
      ]
    }
  ],
  [
    "agencia buenos viajes",
    {
      "name": "AGENCIA BUENOS VIAJES",
      "scopes": [
        "G.BENITEZ Y RUIZ DIAZ DE MELGAREJO (VILLARRICA)"
      ]
    }
  ],
  [
    "agencia de viajes viajero guarani",
    {
      "name": "AGENCIA DE VIAJES VIAJERO GUARANI",
      "scopes": [
        "CERRO CORA 880 C/ ALEJO GARCIA (VILLARRICA)"
      ]
    }
  ],
  [
    "alpa centro de cobranzas",
    {
      "name": "ALPA CENTRO DE COBRANZAS",
      "scopes": [
        "BERNARDINO CABALLERO ESQ ITURBE (YPACARAI)"
      ]
    }
  ],
  [
    "ohana agencia de viajes",
    {
      "name": "OHANA AGENCIA DE VIAJES",
      "scopes": [
        "AVDA MCAL LOPEZ C/ PANAMBI VERÁ (CIUDAD DEL ESTE)"
      ]
    }
  ],
  [
    "deal travel",
    {
      "name": "DEAL TRAVEL",
      "scopes": [
        "25 DE MAYO E/ CURUPAYTY Y PIRIZAL (OBLIGADO)"
      ]
    }
  ]
];
  const bank="Familiar", start="2026-01-01", end="2026-12-31";
  const tiers=[["Clásicas",12],["Oro y Platinum",24]];
  const scope="Todos los días en los locales listados en el PDF, pagando por Bancard/Infonet.";
  const exclusions=["No participan las tarjetas Gourmet ni Móvil Cards."];
  const rows=tiers.map(([tier, installments]) => {
    const card="Tarjetas de crédito Familiar " + tier;
    return {id:"familiar-viajes-2026-"+installments,bank,category:"Viajes",
      merchant_name:"Agencias de viajes adheridas",merchant_locations_or_group:"Sucursales adheridas",
      benefit_type:"cuotas_sin_intereses",benefit_summary:"Hasta "+installments+" cuotas sin intereses",
      percentages:[],verified_cards:card,offer_label:card,
      raw_detail:scope+" "+exclusions[0],caps_and_minimums:"",
      validity:"Desde 2026-01-01 hasta 2026-12-31",promotion_days:["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],day_text:"Todos los días",
      source_url:source,source_page_url:source,source_document_url:pdf,source_verification:"verified",
      month_days:[],ordinal_weekdays:[],last_days_of_month:0,gnb702Merchants:merchants,
      terms:{version:1,starts_on:start,ends_on:end,conflicting_dates:false,cards:[card],limits:[],
        exclusions,additional:[scope],issues:[],status:"parsed"}};
  });
  function add(existing) {
    return existing.some(row => row.bank===bank && [row.source_url,row.source_document_url].includes(source)) ? existing : existing.concat(rows);
  }
  const api={add};
  if(typeof module==="object"&&module.exports)module.exports=api;else root.PaybackFamiliarTravel=api;
})(typeof window==="object"?window:globalThis);
