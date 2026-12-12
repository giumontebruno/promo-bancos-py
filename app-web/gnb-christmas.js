// Official GNB campaign 702. Merchant names/scopes from the PDF opened from GNB's live campaign.
(function (root) {
  const sourcePage = "https://www.beneficiosbancognb.com.py/v2/beneficios/categorias/702";
  const document = "https://www.beneficiosbancognb.com.py/imagenes/5454_bases-y-condiciones-navidad-todos-los-dias-tiendas-shopping-e-interior-electronicaelectrodomesticos-v2.pdf";
  const reviewedIds = new Set(["b1f6bf045c6d08e8", "df494abe25608b57", "712f1e2d35601b04"]);
  const merchantData = [{"name":
"360 Sneaker Store","scopes":
["Shopping del Sol","Distrito Perseverancia","Todas las sucursales"]},{"name":
"50 Calces Importadora De Calzados","scopes":
["Ciudad del Este"]},{"name":
"7 For All Mankind","scopes":
["Shopping del Sol","Distrito Perseverancia"]},{"name":
"A Mi Estilo","scopes":
["Ciudad del Este"]},{"name":
"A3","scopes":
["Santa Rita"]},{"name":
"Academy","scopes":
["Shopping del Sol","Shopping Mariscal","Distrito Perseverancia"]},{"name":
"Actual Modas","scopes":
["Saltos del Guairá"]},{"name":
"Addicted","scopes":
["Todas las sucursales"]},{"name":
"Adidas","scopes":
["Shopping del Sol","Paseo la Galería","Distrito Perseverancia","Todas las sucursales"]},{"name":
"Adidas Originals","scopes":
["Distrito Perseverancia"]},{"name":
"Adolfo Dominguez","scopes":
["Shopping del Sol","Distrito Perseverancia"]},{"name":
"Aeropostale","scopes":
["Paseo la Galería","Shopping Mariscal","Shopping Pinedo"]},{"name":
"AF Peak Lab","scopes":
["Sucursales indicadas en las bases"]},{"name":
"After Six","scopes":
["Todas las sucursales"]},{"name":
"Agua Bendita - Domenica","scopes":
["Shopping del Sol"]},{"name":
"Aki","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Alba Exclusividades","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Albertina","scopes":
["Shopping Mariscal","Todas las sucursales"]},{"name":
"Aldo","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo"]},{"name":
"Aldo Accesorios","scopes":
["Shopping del Sol"]},{"name":
"Alemania Cell","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano","Todas las sucursales"]},{"name":
"Alex","scopes":
["San Estanislao (Santani)"]},{"name":
"Alex S.A.","scopes":
["Todas las sucursales"]},{"name":
"Algo Distinto Boutique","scopes":
["Concepción"]},{"name":
"Almacen de Juguetes","scopes":
["Shopping del Sol"]},{"name":
"Alo Movil","scopes":
["Todas las sucursales"]},{"name":
"Alpha Sport","scopes":
["Villarrica"]},{"name":
"Alto Voltaje S.R.L.","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Amber Store","scopes":
["Villarrica"]},{"name":
"Ambos","scopes":
["Shopping Pinedo","Shopping Mariano"]},{"name":
"América Shop","scopes":
["Encarnación"]},{"name":
"American Eagle","scopes":
["Shopping Mariscal"]},{"name":
"American Footwear","scopes":
["Distrito Perseverancia","Shopping Pinedo"]},{"name":
"American Look","scopes":
["Shopping Mariscal","Shopping Mariano"]},{"name":
"Amoreira/ Farm","scopes":
["Shopping del Sol"]},{"name":
"Andrea María","scopes":
["Shopping Pinedo"]},{"name":
"Angelina Nove","scopes":
["Encarnación"]},{"name":
"Annete Baby Store","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Anouk","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Aphrodite","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Área Top","scopes":
["Concepción"]},{"name":
"Ares","scopes":
["Shopping Mariano","Todas las sucursales"]},{"name":
"Arezzo","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Artaza Hermanos Sa","scopes":
["Todas las sucursales"]},{"name":
"Artemera","scopes":
["Shopping Mariscal","Shopping Pinedo","Sucursales indicadas en las bases"]},{"name":
"Astrid","scopes":
["Distrito Perseverancia"]},{"name":
"Atenas","scopes":
["Villarrica"]},{"name":
"Athina Sleepwear","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Atuare","scopes":
["Shopping Pinedo","Shopping Mariano"]},{"name":
"AYC Jeans","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Baby Cottons","scopes":
["Shopping del Sol"]},{"name":
"Banana Republic","scopes":
["Shopping del Sol"]},{"name":
"Baratao Presentes","scopes":
["Santa Rita"]},{"name":
"Bath And Body","scopes":
["Shopping del Sol"]},{"name":
"Bath And Body Works","scopes":
["Shopping Mariscal"]},{"name":
"Bath & Body Works","scopes":
["Paseo la Galería"]},{"name":
"Baume Perfumería","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Baza","scopes":
["Todas las sucursales"]},{"name":
"Bazar Milena","scopes":
["Saltos del Guairá"]},{"name":
"Bellisima","scopes":
["Paseo la Galería"]},{"name":
"Beltec","scopes":
["Todas las sucursales"]},{"name":
"Bendecida Boutique","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Benditta Collection","scopes":
["Encarnación"]},{"name":
"Benditta Style","scopes":
["Encarnación"]},{"name":
"Bershka","scopes":
["Paseo la Galería"]},{"name":
"Bertoni","scopes":
["Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano","Todas las sucursales","Pedro Juan Caballero"]},{"name":
"Bibi","scopes":
["Paseo la Galería"]},{"name":
"Big Buy","scopes":
["Todas las sucursales"]},{"name":
"Bimba Y Lola","scopes":
["Shopping del Sol"]},{"name":
"Birkenstock","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Bless Boutique Salón","scopes":
["Loma Plata"]},{"name":
"Blessa Import","scopes":
["Saltos del Guairá"]},{"name":
"Blessed","scopes":
["Ciudad del Este"]},{"name":
"BM Comercial","scopes":
["San Estanislao (Santani)"]},{"name":
"Bodega Boutique","scopes":
["Shopping Mariscal","Todas las sucursales"]},{"name":
"Body Club","scopes":
["Todas las sucursales"]},{"name":
"Books","scopes":
["Shopping del Sol","Shopping Mariscal"]},{"name":
"Boxes","scopes":
["Todas las sucursales"]},{"name":
"Brave","scopes":
["Villarrica"]},{"name":
"Bristol","scopes":
["Shopping Mariscal","Shopping Pinedo","Todas las sucursales","Loma Plata"]},{"name":
"Bristol-CDE","scopes":
["Ciudad del Este"]},{"name":
"Bristol-CDE Km.7","scopes":
["Ciudad del Este"]},{"name":
"Bristol-CDE ll","scopes":
["Ciudad del Este"]},{"name":
"Bristol-San Jose CDE","scopes":
["Ciudad del Este"]},{"name":
"Brother Calzados","scopes":
["Encarnación"]},{"name":
"By Vero","scopes":
["Villarrica"]},{"name":
"C&E Ka'avo","scopes":
["San Estanislao (Santani)"]},{"name":
"C Y Ve Multimarcas","scopes":
["San Estanislao (Santani)"]},{"name":
"Café Xpress","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Calida Boutique","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Calzados CDC","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Calzados Mongomery","scopes":
["Todas las sucursales"]},{"name":
"Capodarte","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Caponne Moda Masculina","scopes":
["Ciudad del Este"]},{"name":
"Cardon","scopes":
["Shopping del Sol"]},{"name":
"Carestino","scopes":
["Sucursales indicadas en las bases","Todas las sucursales"]},{"name":
"Carmen Steffens","scopes":
["Shopping del Sol"]},{"name":
"Caro Cuore","scopes":
["Shopping del Sol","Distrito Perseverancia"]},{"name":
"Carter's","scopes":
["Shopping Mariscal"]},{"name":
"Casa Don Pedro","scopes":
["Concepción"]},{"name":
"Casa Enrique Matalon","scopes":
["Todas las sucursales"]},{"name":
"Casa Gonzalito","scopes":
["Villarrica"]},{"name":
"Casa Liz","scopes":
["San Estanislao (Santani)"]},{"name":
"Casa Maria","scopes":
["Paseo la Galería","Shopping Mariscal"]},{"name":
"Casa Mauricio","scopes":
["Encarnación"]},{"name":
"Casa Nissei-CDE","scopes":
["Ciudad del Este"]},{"name":
"CAT","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Ceccconello","scopes":
["Sucursales indicadas en las bases"]},{"name":
"CEI","scopes":
["Shopping del Sol","Shopping Mariano"]},{"name":
"CEI Calzados","scopes":
["Shopping Pinedo"]},{"name":
"Cell Shop","scopes":
["Todas las sucursales","Pedro Juan Caballero"]},{"name":
"Cell Shop Electrónicos","scopes":
["Ciudad del Este"]},{"name":
"Central Shop","scopes":
["Todas las sucursales"]},{"name":
"Cerogrado","scopes":
["Todas las sucursales"]},{"name":
"Champs Elysees","scopes":
["Shopping del Sol","Shopping Pinedo","Shopping Mariano"]},{"name":
"Champs Elysées Parfumerie","scopes":
["Shopping Mariscal","Distrito Perseverancia"]},{"name":
"Champs Elysées Parfurmerie","scopes":
["Paseo la Galería"]},{"name":
"Chicco","scopes":
["Distrito Perseverancia"]},{"name":
"Chikis","scopes":
["Shopping Mariano"]},{"name":
"Chilli Beans","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo"]},{"name":
"Chronos","scopes":
["Distrito Perseverancia"]},{"name":
"Claro","scopes":
["Shopping Pinedo","Todas las sucursales"]},{"name":
"Classic Motos S.R.L.","scopes":
["Loma Plata"]},{"name":
"Climarco","scopes":
["Todas las sucursales"]},{"name":
"CM Cosméticos","scopes":
["Encarnación"]},{"name":
"Coconut Regaleria","scopes":
["Campo 9"]},{"name":
"Cole Haan","scopes":
["Shopping del Sol","Paseo la Galería","Distrito Perseverancia"]},{"name":
"Color Compras","scopes":
["Shopping del Sol","Todas las sucursales"]},{"name":
"Columbia","scopes":
["Paseo la Galería"]},{"name":
"Comercial Dani","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Comercial Ramirez","scopes":
["Curuguaty"]},{"name":
"Complot","scopes":
["Shopping Mariano"]},{"name":
"Compu Compras","scopes":
["Todas las sucursales"]},{"name":
"Compumarket","scopes":
["Shopping del Sol","Shopping Mariscal","Shopping Pinedo","Shopping Mariano","Todas las sucursales"]},{"name":
"Coolook","scopes":
["Shopping del Sol"]},{"name":
"Cortefiel - Pedro del Hierro","scopes":
["Shopping del Sol"]},{"name":
"Cotton Boutique","scopes":
["Villarrica"]},{"name":
"Credi Top","scopes":
["Pedro Juan Caballero"]},{"name":
"Credipar Electrodomésticos","scopes":
["Encarnación"]},{"name":
"Cris Novedades","scopes":
["Curuguaty"]},{"name":
"Crocs","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano"]},{"name":
"Cs Young","scopes":
["Shopping del Sol"]},{"name":
"Cultural Reference","scopes":
["Distrito Perseverancia"]},{"name":
"Cuna Bella","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Cycles Shop (Tienda De Accesorios)","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Cyclesport","scopes":
["Todas las sucursales"]},{"name":
"Da Vinci Libros","scopes":
["Shopping del Sol"]},{"name":
"Damat/Tween","scopes":
["Distrito Perseverancia"]},{"name":
"Daniel Cassin","scopes":
["Shopping Mariscal","Todas las sucursales"]},{"name":
"De La Paz Home Decor","scopes":
["Sucursales indicadas en las bases"]},{"name":
"De La Rosa Joyeria","scopes":
["Encarnación"]},{"name":
"De Marie","scopes":
["Shopping del Sol"]},{"name":
"Decathlon","scopes":
["Paseo la Galería"]},{"name":
"Decodepot","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Dejando Huellas","scopes":
["Todas las sucursales"]},{"name":
"Della Poletti","scopes":
["Shopping del Sol"]},{"name":
"Democrata","scopes":
["Shopping del Sol"]},{"name":
"Denoir","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Mariano"]},{"name":
"Deolinda","scopes":
["Shopping Mariano"]},{"name":
"Deolinda Joyas","scopes":
["Shopping Pinedo"]},{"name":
"Deport Center","scopes":
["Encarnación"]},{"name":
"Deysi Boutique","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Dg Market","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Di Fiore Calzados","scopes":
["Concepción"]},{"name":
"Di Porto Sastreria","scopes":
["Ciudad del Este"]},{"name":
"Di Valentini","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Diana Apodaca","scopes":
["Encarnación"]},{"name":
"Digitall Importados","scopes":
["Curuguaty"]},{"name":
"Discovery Expedition","scopes":
["Shopping Mariscal"]},{"name":
"Ditoni Zapatos Masculino","scopes":
["Ciudad del Este"]},{"name":
"Dudalina","scopes":
["Encarnación"]},{"name":
"Dynasty","scopes":
["Shopping Mariano"]},{"name":
"Dynasty Calzados","scopes":
["Shopping Pinedo"]},{"name":
"El Alba Comercial","scopes":
["Concepción"]},{"name":
"El Bazar","scopes":
["Shopping Pinedo"]},{"name":
"El Lector","scopes":
["Paseo la Galería","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano"]},{"name":
"El Lorito","scopes":
["Loma Plata"]},{"name":
"El Mercadillo","scopes":
["Paseo la Galería"]},{"name":
"El Mercadillo/Almacén de Botellas","scopes":
["Distrito Perseverancia"]},{"name":
"El Pescador","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Electro Boutique","scopes":
["Loma Plata"]},{"name":
"Electro Cell","scopes":
["Concepción"]},{"name":
"Electrocenter","scopes":
["Curuguaty"]},{"name":
"Electrónica Boufleur","scopes":
["Santa Rita"]},{"name":
"ELECTRONICA R y C","scopes":
["Shopping Pinedo"]},{"name":
"Elefante Negro","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Elektron","scopes":
["Todas las sucursales"]},{"name":
"Emtop Store","scopes":
["Todas las sucursales"]},{"name":
"Eneache","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Todas las sucursales"]},{"name":
"Entre Hilos Home","scopes":
["Shopping Mariscal"]},{"name":
"Entrecruces","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Eskala","scopes":
["Shopping Pinedo"]},{"name":
"Estancias","scopes":
["Shopping del Sol"]},{"name":
"Estilo Sur","scopes":
["Sucursales indicadas en las bases"]},{"name":
"ESTOY","scopes":
["Distrito Perseverancia"]},{"name":
"Euphoria","scopes":
["Villarrica"]},{"name":
"Eureka","scopes":
["Shopping Mariscal"]},{"name":
"Eureka Kids","scopes":
["Shopping del Sol"]},{"name":
"F y E Novedades","scopes":
["Loma Plata"]},{"name":
"Faenza","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Fan Bag","scopes":
["Sucursales indicadas en las bases"]},{"name":
"FEH R Import","scopes":
["Loma Plata"]},{"name":
"Ferbo","scopes":
["Curuguaty"]},{"name":
"Fila","scopes":
["Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Fitway","scopes":
["Shopping del Sol","Todas las sucursales"]},{"name":
"Florencia","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Florida Shopping","scopes":
["Shopping Pinedo"]},{"name":
"For Men Store Shopping Jardin","scopes":
["Ciudad del Este"]},{"name":
"Forever 21","scopes":
["Shopping del Sol"]},{"name":
"Fork","scopes":
["Shopping del Sol"]},{"name":
"Fox Regalos","scopes":
["Santa Rita"]},{"name":
"Freesia Perfumería","scopes":
["Concepción"]},{"name":
"Fuschia","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo"]},{"name":
"Fuzion","scopes":
["Paseo la Galería"]},{"name":
"Gadget","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Game Cell","scopes":
["Todas las sucursales"]},{"name":
"Gametec Sa (Atacado Connect)","scopes":
["Ciudad del Este"]},{"name":
"GAP","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Garotas & Accesorios","scopes":
["Saltos del Guairá"]},{"name":
"Gastrónoma","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Genz","scopes":
["Todas las sucursales"]},{"name":
"Geox","scopes":
["Shopping del Sol"]},{"name":
"GH1S","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Ginebra","scopes":
["Shopping del Sol"]},{"name":
"Gino Ventori","scopes":
["Shopping del Sol"]},{"name":
"Gino Ventori - Democrata","scopes":
["Paseo la Galería"]},{"name":
"Giorgio","scopes":
["Shopping del Sol"]},{"name":
"Glamore","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Glezz","scopes":
["Ciudad del Este"]},{"name":
"Golden King E.A.S. Unipersonal","scopes":
["Pedro Juan Caballero"]},{"name":
"Gondola Johnnie Walker","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Gonzalez Gimenez","scopes":
["Todas las sucursales"]},{"name":
"Gonzalito","scopes":
["Todas las sucursales"]},{"name":
"Gotitas","scopes":
["Shopping Pinedo","Shopping Mariano"]},{"name":
"Gregorio Luzko","scopes":
["Encarnación"]},{"name":
"Guess","scopes":
["Shopping Mariscal","Shopping Pinedo"]},{"name":
"Gun´s Urban Wear","scopes":
["Sucursales indicadas en las bases"]},{"name":
"H&M","scopes":
["Paseo la Galería","Distrito Perseverancia"]},{"name":
"H&M Home","scopes":
["Paseo la Galería"]},{"name":
"Ha Comercial","scopes":
["Concepción"]},{"name":
"Havaianas","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Hechizada Boutique","scopes":
["Villarrica"]},{"name":
"Henley","scopes":
["Todas las sucursales"]},{"name":
"Hering","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Hering Kids","scopes":
["Shopping del Sol"]},{"name":
"Hey Dude","scopes":
["Distrito Perseverancia"]},{"name":
"Hiebert Motoshop","scopes":
["Loma Plata"]},{"name":
"High And Low","scopes":
["Paseo la Galería"]},{"name":
"Hipermercado de la CCU","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Hogar Feliz","scopes":
["Todas las sucursales"]},{"name":
"Hoka","scopes":
["Shopping del Sol"]},{"name":
"Hope","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Hope Resort","scopes":
["Shopping del Sol"]},{"name":
"Hugo Boss","scopes":
["Shopping del Sol"]},{"name":
"Hush Puppies","scopes":
["Shopping del Sol"]},{"name":
"Hydro Clean","scopes":
["Todas las sucursales"]},{"name":
"I Market","scopes":
["Todas las sucursales"]},{"name":
"Ideas tu Tienda","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Ignacio","scopes":
["Ciudad del Este"]},{"name":
"Impacto","scopes":
["Shopping del Sol"]},{"name":
"Indian","scopes":
["Paseo la Galería","Shopping Mariscal","Shopping Pinedo"]},{"name":
"Indio","scopes":
["Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Ines De La Flor","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Infinit","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Infodreams","scopes":
["Loma Plata"]},{"name":
"Infor Speed","scopes":
["Encarnación"]},{"name":
"Inverfin","scopes":
["Todas las sucursales","San Estanislao (Santani)"]},{"name":
"Iphone Boutique","scopes":
["Todas las sucursales"]},{"name":
"Iphone Service","scopes":
["Todas las sucursales"]},{"name":
"Iphonelandia","scopes":
["Todas las sucursales"]},{"name":
"Iphonetec","scopes":
["Todas las sucursales"]},{"name":
"Iporante E.A.S","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Isadora","scopes":
["Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano"]},{"name":
"Isdin","scopes":
["Paseo la Galería"]},{"name":
"Isdin (Góndola)","scopes":
["Shopping del Sol","Shopping Pinedo"]},{"name":
"Istore","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Istore Paraguay- Iphone Store","scopes":
["Todas las sucursales"]},{"name":
"Istore (Paseo La Galería)","scopes":
["Todas las sucursales"]},{"name":
"Izipizi","scopes":
["Shopping del Sol"]},{"name":
"Jach Store Cde","scopes":
["Ciudad del Este"]},{"name":
"Jack & Jones","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Jaime Sebastian Delgado Gonzalez","scopes":
["Encarnación"]},{"name":
"Jakare La Tienda","scopes":
["Villarrica"]},{"name":
"Janie and Jack","scopes":
["Distrito Perseverancia"]},{"name":
"Javi Deportes","scopes":
["Encarnación"]},{"name":
"Jeep","scopes":
["Shopping Pinedo"]},{"name":
"John Foos","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Johnnie Walker","scopes":
["Distrito Perseverancia"]},{"name":
"Jonas Meinerz - Electrodomésticos","scopes":
["Santa Rita"]},{"name":
"Jonathan Comercial","scopes":
["Concepción"]},{"name":
"Joolz","scopes":
["Shopping del Sol"]},{"name":
"Josefina","scopes":
["Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Joyería Armele","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Joyería Esplendor","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Joyería Luxor","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Joyería Silver Line","scopes":
["Todas las sucursales"]},{"name":
"Juguetería Me Encanta","scopes":
["Todas las sucursales"]},{"name":
"Kalua","scopes":
["Shopping Mariano","Todas las sucursales"]},{"name":
"Kalua Villarrica","scopes":
["Villarrica"]},{"name":
"Kami Store","scopes":
["San Estanislao (Santani)"]},{"name":
"Katupyry Electrónica","scopes":
["San Estanislao (Santani)"]},{"name":
"Kenneth Cole","scopes":
["Paseo la Galería"]},{"name":
"Kerastase","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia"]},{"name":
"Kids Atelier","scopes":
["Distrito Perseverancia"]},{"name":
"Klumme","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Koala","scopes":
["Shopping Pinedo"]},{"name":
"Kosiuko","scopes":
["Todas las sucursales"]},{"name":
"Kosiuko/ Herencia","scopes":
["Shopping del Sol"]},{"name":
"Kube","scopes":
["Todas las sucursales"]},{"name":
"Kurt Geiger","scopes":
["Distrito Perseverancia"]},{"name":
"L´Occitane","scopes":
["Shopping del Sol"]},{"name":
"La Casa De Los Bebederos","scopes":
["Loma Plata"]},{"name":
"La Formentera","scopes":
["Sucursales indicadas en las bases"]},{"name":
"La Gloria Eterna Store","scopes":
["Paseo la Galería"]},{"name":
"La Hacienda Chaqueña","scopes":
["Loma Plata"]},{"name":
"La Hora De Las Compras","scopes":
["Todas las sucursales"]},{"name":
"La Linda Boutique","scopes":
["Santa Rita"]},{"name":
"La Norteña Comercial","scopes":
["Concepción"]},{"name":
"La Parfumerie Vendôme","scopes":
["Shopping del Sol"]},{"name":
"La Princesa","scopes":
["Sucursales indicadas en las bases"]},{"name":
"La Tabaquería","scopes":
["Encarnación"]},{"name":
"La Tienda De Candy","scopes":
["Ciudad del Este"]},{"name":
"La Tule","scopes":
["Concepción"]},{"name":
"La Vitrina","scopes":
["San Estanislao (Santani)"]},{"name":
"Lacoste","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Lala Kids","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Larel Modas y Deporte","scopes":
["Ciudad del Este"]},{"name":
"Las Margot","scopes":
["Shopping Pinedo"]},{"name":
"Las Pepas","scopes":
["Distrito Perseverancia"]},{"name":
"Laser Import","scopes":
["Todas las sucursales"]},{"name":
"Lavih Emprendimientos E.A.S.","scopes":
["Pedro Juan Caballero"]},{"name":
"Le Parfum","scopes":
["Shopping del Sol","Distrito Perseverancia","Shopping Mariano"]},{"name":
"Leticia Welvaert Boutique","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Levi´s","scopes":
["Distrito Perseverancia"]},{"name":
"Levis","scopes":
["Shopping del Sol"]},{"name":
"Liberato","scopes":
["Todas las sucursales"]},{"name":
"Librería Da Vinci","scopes":
["Shopping Mariscal"]},{"name":
"Lion","scopes":
["Shopping Mariano"]},{"name":
"Literato","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Live","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Lizi Lencería","scopes":
["Shopping Pinedo"]},{"name":
"Llarrea Store","scopes":
["Curuguaty"]},{"name":
"Loftmarks","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Loja Zimmer","scopes":
["Santa Rita"]},{"name":
"Look Intima","scopes":
["Encarnación"]},{"name":
"Lorelet Joyeria","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Love Moschino - Max&Co","scopes":
["Paseo la Galería"]},{"name":
"Lovely","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Lupo","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Mabelar","scopes":
["Saltos del Guairá"]},{"name":
"MAC","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Macron","scopes":
["Todas las sucursales"]},{"name":
"Maestro","scopes":
["Shopping del Sol","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Todas las sucursales"]},{"name":
"Maleval","scopes":
["Villarrica"]},{"name":
"Malu Boutique","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Mango","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Marcy Joyas","scopes":
["Santa Rita"]},{"name":
"Maria Candela","scopes":
["Shopping del Sol"]},{"name":
"Maria Cher","scopes":
["Shopping del Sol"]},{"name":
"Maria La Paz - Cootchy Coo","scopes":
["Distrito Perseverancia"]},{"name":
"Marsal","scopes":
["Todas las sucursales"]},{"name":
"Martel","scopes":
["Shopping Mariscal","Shopping Pinedo","Shopping Mariano","Todas las sucursales"]},{"name":
"Massimo Dutti","scopes":
["Paseo la Galería"]},{"name":
"Match","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Maxicolor S.A.C.I","scopes":
["Encarnación"]},{"name":
"Maxifarma Encarnacion S.A.","scopes":
["Encarnación"]},{"name":
"Maybelline","scopes":
["Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"MC Boutique","scopes":
["Campo 9"]},{"name":
"Me Encanta Jugueteria","scopes":
["Encarnación"]},{"name":
"Mega Electrónicos","scopes":
["Ciudad del Este"]},{"name":
"Megumo","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Men Paraguay","scopes":
["Todas las sucursales"]},{"name":
"Men Paraguay Suc. Cde","scopes":
["Ciudad del Este"]},{"name":
"Mercado Digital","scopes":
["Todas las sucursales"]},{"name":
"Mercedez-Benz","scopes":
["Shopping del Sol"]},{"name":
"Merli Boutique","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Meta Sport","scopes":
["Shopping del Sol","Shopping Pinedo"]},{"name":
"Meta Sports","scopes":
["Shopping Mariscal","Shopping Mariano","Todas las sucursales"]},{"name":
"Meta Women","scopes":
["Todas las sucursales"]},{"name":
"Metalurgica Cial.","scopes":
["Todas las sucursales"]},{"name":
"Mi Paisito","scopes":
["Todas las sucursales"]},{"name":
"Mia Bella","scopes":
["Encarnación"]},{"name":
"Mia Tramontina","scopes":
["Saltos del Guairá"]},{"name":
"Minisuper Ideal","scopes":
["Loma Plata"]},{"name":
"Mixsoon","scopes":
["Shopping Mariscal"]},{"name":
"Mobo","scopes":
["Shopping Pinedo","Shopping Mariano"]},{"name":
"Mobo Accesorios","scopes":
["Shopping del Sol","Shopping Mariscal"]},{"name":
"Moldura Minuto","scopes":
["Shopping del Sol"]},{"name":
"Monarca Semi Joyas","scopes":
["Santa Rita"]},{"name":
"Moni Schuss","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Monita Boutique","scopes":
["Concepción"]},{"name":
"Mont Blanc","scopes":
["Shopping del Sol"]},{"name":
"Moplex","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Morena Canela","scopes":
["Ciudad del Este"]},{"name":
"Moss","scopes":
["Paseo la Galería","Shopping Pinedo"]},{"name":
"Moss Sallustro","scopes":
["Shopping Mariscal"]},{"name":
"Motorola","scopes":
["Paseo la Galería","Shopping Pinedo"]},{"name":
"Movidal","scopes":
["Santa Rita"]},{"name":
"Multi Tech","scopes":
["Shopping Pinedo"]},{"name":
"Multicolor Pinturas","scopes":
["Encarnación"]},{"name":
"Multilog Sociedad Anónima","scopes":
["Pedro Juan Caballero"]},{"name":
"Multiofertas","scopes":
["San Estanislao (Santani)"]},{"name":
"Multitienda","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Mundo Da Crianca","scopes":
["Santa Rita"]},{"name":
"Muri Cake House","scopes":
["San Estanislao (Santani)"]},{"name":
"Music Hall","scopes":
["Todas las sucursales"]},{"name":
"Musseline","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Muul","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Myinfinity Cosméticos","scopes":
["Santa Rita"]},{"name":
"Mylan","scopes":
["Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Mylan Eyewear","scopes":
["Saltos del Guairá"]},{"name":
"Napoles","scopes":
["Villarrica"]},{"name":
"Nasa Jeans","scopes":
["Shopping Mariscal"]},{"name":
"Nathan Dario Comercial","scopes":
["Saltos del Guairá"]},{"name":
"Nespresso","scopes":
["Shopping del Sol"]},{"name":
"New Balance","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano"]},{"name":
"New Era","scopes":
["Distrito Perseverancia","Todas las sucursales"]},{"name":
"Ngo","scopes":
["Todas las sucursales"]},{"name":
"Nic.Cyn - Pro Fitwear","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Nice","scopes":
["Shopping del Sol","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Nike","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Todas las sucursales"]},{"name":
"Nine West","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Nissei","scopes":
["Distrito Perseverancia","Todas las sucursales"]},{"name":
"Nobre Accesorios","scopes":
["Curuguaty"]},{"name":
"O Boticário","scopes":
["Shopping Pinedo"]},{"name":
"Oboticario","scopes":
["Shopping del Sol","Shopping Mariscal"]},{"name":
"Odette","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Office World","scopes":
["Loma Plata"]},{"name":
"Olier","scopes":
["Todas las sucursales","Ciudad del Este"]},{"name":
"Olinda Shoes","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Ombu","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Onda Chic","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Only Brands Outlet","scopes":
["Ciudad del Este"]},{"name":
"Oñondive","scopes":
["Pedro Juan Caballero"]},{"name":
"Óptica Arar","scopes":
["Todas las sucursales"]},{"name":
"Óptica Carron","scopes":
["Shopping Mariscal"]},{"name":
"Óptica Charpentier","scopes":
["Todas las sucursales"]},{"name":
"Óptica Itapúa","scopes":
["Encarnación"]},{"name":
"Óptica Luce","scopes":
["Todas las sucursales"]},{"name":
"Óptica Pukal","scopes":
["Encarnación"]},{"name":
"Óptica Uno","scopes":
["Distrito Perseverancia"]},{"name":
"Óptica Valemar","scopes":
["Todas las sucursales"]},{"name":
"Óptica Valerio","scopes":
["Shopping del Sol"]},{"name":
"Óptica Vision","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Oscorp Technology (Quanta)","scopes":
["Ciudad del Este"]},{"name":
"Outdoors","scopes":
["Todas las sucursales"]},{"name":
"Over All","scopes":
["Shopping del Sol"]},{"name":
"OVS","scopes":
["Paseo la Galería"]},{"name":
"OVS Kids","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Paats & Paats","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Pablito Sports","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Palupia","scopes":
["Paseo la Galería"]},{"name":
"Pamela Garelik Bags","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Pampero","scopes":
["Shopping Pinedo","Shopping Mariano"]},{"name":
"Pandi Shop- Tienda De Regalos","scopes":
["Todas las sucursales"]},{"name":
"Pandolfo","scopes":
["Todas las sucursales"]},{"name":
"Pandora","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Papyrum","scopes":
["Shopping del Sol","Distrito Perseverancia"]},{"name":
"Paradiso","scopes":
["Distrito Perseverancia"]},{"name":
"Paraguay Spirit","scopes":
["Encarnación"]},{"name":
"Parfois","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Todas las sucursales"]},{"name":
"Partout","scopes":
["Curuguaty"]},{"name":
"Patachoca Calzados","scopes":
["Ciudad del Este"]},{"name":
"Patrol","scopes":
["Shopping Mariscal","Shopping Pinedo","Shopping Mariano","Todas las sucursales"]},{"name":
"PC House","scopes":
["Todas las sucursales"]},{"name":
"PC House Informática","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"PDPAOLA","scopes":
["Shopping del Sol"]},{"name":
"Penina Shoes y Gala For Men","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Penti","scopes":
["Distrito Perseverancia"]},{"name":
"Perfumería Mile","scopes":
["Pedro Juan Caballero"]},{"name":
"Phonetech","scopes":
["Todas las sucursales"]},{"name":
"Piccolino","scopes":
["Todas las sucursales"]},{"name":
"Piedra de Luna - Eternity","scopes":
["Paseo la Galería"]},{"name":
"Pierre Lannier","scopes":
["Paseo la Galería"]},{"name":
"Pilar","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Pima Cotton","scopes":
["Distrito Perseverancia","Todas las sucursales"]},{"name":
"Pipol","scopes":
["Shopping del Sol","Shopping Mariscal"]},{"name":
"Planet Outlet","scopes":
["Pedro Juan Caballero"]},{"name":
"Planet Toys","scopes":
["Paseo la Galería","Todas las sucursales"]},{"name":
"Prune","scopes":
["Shopping del Sol","Shopping Mariscal","Distrito Perseverancia"]},{"name":
"PSA Purificadores De Agua","scopes":
["Todas las sucursales"]},{"name":
"Pulsak","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Mariano","Todas las sucursales"]},{"name":
"Puma","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Punto Cell","scopes":
["Concepción"]},{"name":
"Quiero Py","scopes":
["Ciudad del Este"]},{"name":
"Quiksilver","scopes":
["Distrito Perseverancia","Todas las sucursales"]},{"name":
"Quineo Warehouse","scopes":
["Shopping Mariscal"]},{"name":
"Raissa","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Rajomar Calzados","scopes":
["Encarnación"]},{"name":
"Ramonita Comercial","scopes":
["Concepción"]},{"name":
"Rania","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Raphaella Booz","scopes":
["Shopping Mariscal"]},{"name":
"Rapsodia","scopes":
["Shopping del Sol","Distrito Perseverancia"]},{"name":
"Raquel Boutique","scopes":
["Villarrica"]},{"name":
"Refrinar","scopes":
["Santa Rita"]},{"name":
"Refrisur","scopes":
["Encarnación"]},{"name":
"Resolute","scopes":
["Pedro Juan Caballero"]},{"name":
"Romicoiffure","scopes":
["Loma Plata"]},{"name":
"Rondina","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano","Todas las sucursales","Ciudad del Este"]},{"name":
"Rookie","scopes":
["Shopping Pinedo"]},{"name":
"Ropería Pameli","scopes":
["Loma Plata"]},{"name":
"Rosa Azul","scopes":
["Santa Rita"]},{"name":
"Rotela | Moda Masculina","scopes":
["Ciudad del Este"]},{"name":
"Rusty","scopes":
["Shopping Pinedo"]},{"name":
"Sabela","scopes":
["Distrito Perseverancia","Sucursales indicadas en las bases"]},{"name":
"Sallustro","scopes":
["Todas las sucursales"]},{"name":
"Sallustro Multimarcas","scopes":
["Shopping Mariano"]},{"name":
"Sallustro Sport","scopes":
["Shopping Pinedo"]},{"name":
"Salón Market","scopes":
["Todas las sucursales"]},{"name":
"Saltarín Rojo","scopes":
["Todas las sucursales"]},{"name":
"Salvame Maria","scopes":
["Ciudad del Este"]},{"name":
"Samsonite","scopes":
["Shopping del Sol"]},{"name":
"Samsung","scopes":
["Shopping del Sol"]},{"name":
"San Isidro Show Room","scopes":
["Encarnación"]},{"name":
"San Juan Electrodomésticos","scopes":
["Encarnación"]},{"name":
"San Juan Ventas Y Servicios","scopes":
["Encarnación"]},{"name":
"San Lorenzo Muebles","scopes":
["Santa Rita"]},{"name":
"Saoli","scopes":
["Ciudad del Este"]},{"name":
"Sar Cosméticos","scopes":
["Encarnación"]},{"name":
"Sartori Centro De Compras","scopes":
["Concepción"]},{"name":
"Sax","scopes":
["Distrito Perseverancia"]},{"name":
"Scala","scopes":
["Paseo la Galería"]},{"name":
"Sfera","scopes":
["Distrito Perseverancia"]},{"name":
"Shark Suplementos","scopes":
["Encarnación"]},{"name":
"Shay","scopes":
["Distrito Perseverancia"]},{"name":
"Shelly","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Shopping Británico","scopes":
["Shopping del Sol","Shopping Mariscal","Shopping Pinedo","Todas las sucursales"]},{"name":
"Shopping China","scopes":
["Todas las sucursales","Ciudad del Este","Pedro Juan Caballero","Saltos del Guairá"]},{"name":
"Shopping Itaipu","scopes":
["Saltos del Guairá"]},{"name":
"SI Importados","scopes":
["Saltos del Guairá"]},{"name":
"Sisi For Men","scopes":
["Pedro Juan Caballero"]},{"name":
"Skechers","scopes":
["Shopping del Sol","Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Ciudad del Este"]},{"name":
"Sketchers","scopes":
["Paseo la Galería"]},{"name":
"Sol & Lua","scopes":
["Santa Rita"]},{"name":
"Soundata","scopes":
["Todas las sucursales"]},{"name":
"Sport House","scopes":
["Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Todas las sucursales"]},{"name":
"Sport Run","scopes":
["Villarrica"]},{"name":
"Sports House","scopes":
["Shopping Mariano"]},{"name":
"Springfield","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Stanley Paraguay","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Startup Sociedad Anónima","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Sticker Juguetería","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Stradivarius","scopes":
["Paseo la Galería"]},{"name":
"Straubing Sociedad Anónima","scopes":
["Ciudad del Este"]},{"name":
"Styl Óptica","scopes":
["Encarnación"]},{"name":
"Sueñolar","scopes":
["Paseo la Galería","Distrito Perseverancia","Shopping Pinedo"]},{"name":
"Sur Óptica - Hohenau","scopes":
["Obligado (Colonias Unidas)"]},{"name":
"Swarosvki","scopes":
["Shopping del Sol"]},{"name":
"Swarovski","scopes":
["Paseo la Galería","Shopping Mariscal"]},{"name":
"Swatch","scopes":
["Shopping del Sol"]},{"name":
"Syrocco","scopes":
["Todas las sucursales"]},{"name":
"Tatombore","scopes":
["Shopping Pinedo"]},{"name":
"Tatter Store","scopes":
["Todas las sucursales"]},{"name":
"Tecno Padel","scopes":
["Todas las sucursales"]},{"name":
"TecnoStore","scopes":
["Paseo la Galería","Todas las sucursales"]},{"name":
"Teko","scopes":
["Paseo la Galería"]},{"name":
"The Aroma Company","scopes":
["Shopping Pinedo"]},{"name":
"The Library","scopes":
["Shopping del Sol"]},{"name":
"The Vitamin Shoppe","scopes":
["Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano","Todas las sucursales"]},{"name":
"Tienda Imperial Shein","scopes":
["Shopping Mariano"]},{"name":
"Tienda Marijo","scopes":
["Ciudad del Este"]},{"name":
"Tienda Movil","scopes":
["Shopping del Sol","Shopping Pinedo","Todas las sucursales"]},{"name":
"Tienda Urbana","scopes":
["Loma Plata"]},{"name":
"Tienda Yankee","scopes":
["Todas las sucursales"]},{"name":
"Tikiland","scopes":
["Ciudad del Este"]},{"name":
"Timberland","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"TL Sports","scopes":
["Shopping del Sol","Todas las sucursales"]},{"name":
"TL Sports & Outdoors","scopes":
["Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Shopping Mariano"]},{"name":
"Tobogán","scopes":
["Distrito Perseverancia"]},{"name":
"Todo Hogar","scopes":
["Todas las sucursales"]},{"name":
"Todo Moda","scopes":
["Shopping Mariscal","Distrito Perseverancia","Shopping Pinedo","Shopping Mariano"]},{"name":
"Todo Tenis","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Todocenter","scopes":
["Villarrica"]},{"name":
"Tomford","scopes":
["Shopping del Sol"]},{"name":
"Toque Final","scopes":
["Campo 9"]},{"name":
"Tous","scopes":
["Shopping del Sol"]},{"name":
"Toy House","scopes":
["Santa Rita"]},{"name":
"Traffic London","scopes":
["Shopping Pinedo"]},{"name":
"Tranquera","scopes":
["Distrito Perseverancia"]},{"name":
"Tu Almacen FD","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Tu Baúl","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Tu Tienda De Regalos","scopes":
["Loma Plata"]},{"name":
"Tu Tienda Mujer","scopes":
["Curuguaty"]},{"name":
"Tupi","scopes":
["Todas las sucursales"]},{"name":
"Under Armour","scopes":
["Shopping del Sol","Paseo la Galería","Shopping Mariscal"]},{"name":
"Unicentro","scopes":
["Shopping Mariscal"]},{"name":
"Unico´s","scopes":
["Campo 9"]},{"name":
"United Colors of Benetton","scopes":
["Shopping del Sol","Paseo la Galería"]},{"name":
"Universo Electrodomésticos","scopes":
["Todas las sucursales"]},{"name":
"Urban Haus","scopes":
["Shopping del Sol","Shopping Pinedo"]},{"name":
"Urbanico","scopes":
["Villarrica"]},{"name":
"Uza","scopes":
["Distrito Perseverancia"]},{"name":
"Uza Shoes","scopes":
["Sucursales indicadas en las bases"]},{"name":
"Vainilla Boutique","scopes":
["Concepción"]},{"name":
"Valence","scopes":
["Shopping Mariano"]},{"name":
"Valerie","scopes":
["Villarrica"]},{"name":
"Vans","scopes":
["Paseo la Galería","Shopping Mariscal","Distrito Perseverancia"]},{"name":
"Velvet Perfumería","scopes":
["Encarnación"]},{"name":
"Vendome","scopes":
["Shopping del Sol"]},{"name":
"Vendome Joyería","scopes":
["Paseo la Galería"]},{"name":
"Vendome Multimarcas","scopes":
["Paseo la Galería"]},{"name":
"Vendome Relojeria y Joyeria","scopes":
["Shopping del Sol"]},{"name":
"Verdad Consecuencia","scopes":
["Paseo la Galería","Shopping Pinedo"]},{"name":
"Verdad o Consecuencia","scopes":
["Shopping Mariano"]},{"name":
"Vernier","scopes":
["Paseo la Galería","Shopping Pinedo","Shopping Mariano"]},{"name":
"Veronica Torres","scopes":
["Shopping Mariscal"]},{"name":
"Veronica Willigs","scopes":
["Shopping del Sol"]},{"name":
"VGS","scopes":
["Shopping Mariano"]},{"name":
"Victor Center","scopes":
["Pedro Juan Caballero"]},{"name":
"Victoria Joyas","scopes":
["Todas las sucursales"]},{"name":
"Victoria´s Secret","scopes":
["Shopping Mariscal"]},{"name":
"Victorias Secret","scopes":
["Shopping del Sol"]},{"name":
"Victorinox","scopes":
["Shopping del Sol"]},{"name":
"Visuar","scopes":
["Todas las sucursales"]},{"name":
"Vita Bella","scopes":
["Villarrica"]},{"name":
"Womens Secret","scopes":
["Shopping del Sol"]},{"name":
"World Vestium","scopes":
["Distrito Perseverancia"]},{"name":
"Wrangler","scopes":
["Paseo la Galería","Shopping Mariscal","Shopping Pinedo","Todas las sucursales"]},{"name":
"Yute","scopes":
["Shopping del Sol"]},{"name":
"Yves Rocher","scopes":
["Paseo la Galería"]},{"name":
"Zara","scopes":
["Paseo la Galería"]},{"name":
"Zara Home","scopes":
["Paseo la Galería"]}];
  const norm = (value) => String(value || "").normalize("NFKD").replace(/\p{M}/gu, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const routeData = [
  {
    "name": "836",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Acuarela",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Al Vuelo",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Almacen De Pizzas",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Almacen De Sushi",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Asia Pop",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Bar Leo",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Bar San Roque",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Bellini Pasta",
    "scopes": [
      "Paseo Carmelitas, Shopping del Sol, Shopping Mariscal, Paseo La Galería, Shopping Mariano, Shopping Pinedo, Shopping San Lorenzo, Fuente Shopping de Salemma, Shopping Multiplaza, Calle Palma, Sajonia y Estación Los Jardines Luque"
    ]
  },
  {
    "name": "Bolsi",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Brasa Y Leña",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Brujas Resto",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Bucca Pastas",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Burger King",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Cacerola",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Carlitos Ways",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Casa Lorenzo",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Chino Rich – Sushi & Wok",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Churrasquería America Grill Encarnación",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Cien Montaditos",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Costa Colón",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Del Vecchio",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Don Vito",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "El Café Frances – San Bernardino",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "El Legado",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "El Molino Confitería",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "El Toque Aleman Steak Haus",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Ese Lugar",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Fabric Sushi",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Frida",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Grosso",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Guay Rooftop",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Hanna Healthy Food",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Heladería Paris",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Hiroshima Asunción",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Hiroshima Encarnación",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Honey",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Il Capo – Pastas De Verdad",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Il Mercato Bellini",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Javorai",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Josephine De Talleyrand",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Juan Valdez",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Kessel",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Kessel Sky Bar",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Kfc",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Cabrera",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Casa Pederzani",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Cava – Hotel Villamorra Suites",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Estación – Restaurante Hotel La Candelaria",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Maria",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Nutry",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Paraguayita",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Piccola Romanaccio",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Preferida",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "La Vienesa",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Le Sommelier Bar Restaurante",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Lido Bar",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Margarita Resto Bar – Vista Alegre",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Maurice De Talleyrand",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Mburuvicha - Cde – Restaurante Hotel Acaray",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Mburuvicha - Encarnación – Restautante Hotel Casino Acaray",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Mc Donald´S",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Milord - Restaurante Del Hotel Mi Lord - Encarnación",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Morado",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Moshi Moshi",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Mostaza",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Mume Resto Bar",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Naturissima",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Negroni",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Ña Eustaquia",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Ña Virginia",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "O Gaucho",
    "scopes": [
      "Asunción",
      "San Bernardino"
    ]
  },
  {
    "name": "Pan Y Circo Villarrica",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Papillon – Bella Vista",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Paraqvria – Restaurante Hotal La Misión",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "PAULISTA GRILL (Suc. San Martín y Suc. Fdo. de la Mora)",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Pederzani Caffè Bistro",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Pizza Hut",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Porchetta",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Puerto Pira",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Quattro D",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Rayuela Bistro",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Rodizio Churrasqueria",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Sabores De Mi Tierra",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "San Miguel- Asunción",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "San Miguel- Cde",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "San Pietro",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Sawasdee – Authentic Thai Cuisine",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Sbarro",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Shangri-La – Restaurant Chino",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Stilo Campo Grill",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Sul Brasil Churrasquería",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Sushi House",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Sushi Pop",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "TABERNA ESPAÑOLA (Las Mercedes)",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Takuare´E Resto – Restaurante Del Hotel Bisini - Cde",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Takuare´E Resto – Restaurante Del Hotel Dazzler",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Takuare´E Resto – Restaurante Del Hotel Esplendor",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Talleyrand",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Tempo Resto Colletion",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Terracota – Areguá",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Tgi Fridays",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "The Clover Pub",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Todo Rico Café & Comidas",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Toro Resto",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Tr Café Cotidiano Bar",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Treffen Bistró Fusión",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Tu Sushi",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Westfalia",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Xumaq",
    "scopes": [
      "Locales indicados en las bases"
    ]
  },
  {
    "name": "Yasyreta - Restaurante Del Hotel Guaraní",
    "scopes": [
      "Locales indicados en las bases"
    ]
  }
];
  const spaData = [
  {
    "name": "Adri Rolon Studio",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "AG Esthetic Center",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Amano Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "AS Lab Color",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Ava Club",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bacan Barberia y Peluquería",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Barberia Macuto",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bellisima",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bellmont Barbería",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bendito Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Biolaser Medicina Estética",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bomo",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bonica",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Bucci",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Carolina Zarate",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Centro Estético Jourdan",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Clínica Galego",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Coco Beauty Center",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Depelle",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Depyless",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Dermalaser",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Dermobeauty",
    "scopes": [
      "Casa Central, Paseo La Galería, Shopping del Sol, Barrio Jara, San Lorenzo, Fuente Shopping, Mburucuyá, Century Plaza, Barrio Herrera, Sajonia y Luque"
    ]
  },
  {
    "name": "Diana Apodaca",
    "scopes": [
      "Asunción",
      "Encarnación"
    ]
  },
  {
    "name": "Didonna",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Dino Haute Coiffure",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Estudio Nuvia",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Galana",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "La Guarida",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "La Pelu Hair Studio",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Layane",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Leotattobarber",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Lila Grassi",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Lu Almada Nails Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Lumina Clinica Estética",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Luna Glam Hair Studio",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Maison Men",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Maison Mint",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Martiderm",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Namaste Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Nutrifit Spa y Belleza",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Peluqueria y Spa Damas Club Centenario",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Raio Bemba",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Rossie Beauty Center",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Royal Beauty Sthetic",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Sally Coiffure",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Saona Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Sauna Caballeros Club Centenario",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Serendipia Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "SG Clinic",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Soham",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Tajos",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Thaya Clinic Spa",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Velours",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Wellness Clinic",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Younique",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Zenclass",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "ZIC Peluquería",
    "scopes": [
      "Asunción"
    ]
  },
  {
    "name": "Alto Estilo Chelo",
    "scopes": [
      "Campo 9"
    ]
  },
  {
    "name": "Cubans",
    "scopes": [
      "Campo 9"
    ]
  },
  {
    "name": "Maggi Beauty Salon",
    "scopes": [
      "Campo 9"
    ]
  },
  {
    "name": "Espacio Alfa",
    "scopes": [
      "Ciudad del Este"
    ]
  },
  {
    "name": "Junior Schmechel Salon De Belleza",
    "scopes": [
      "Ciudad del Este",
      "Santa Rita"
    ]
  },
  {
    "name": "Pretty Station",
    "scopes": [
      "Ciudad del Este"
    ]
  },
  {
    "name": "Rita´s Cabelereiras",
    "scopes": [
      "Ciudad del Este"
    ]
  },
  {
    "name": "Rommy Femenino/Masculino",
    "scopes": [
      "Ciudad del Este"
    ]
  },
  {
    "name": "Sienna Spa",
    "scopes": [
      "Ciudad del Este"
    ]
  },
  {
    "name": "Centro Estetico Aida Ayala",
    "scopes": [
      "Concepción"
    ]
  },
  {
    "name": "Chino Barberia",
    "scopes": [
      "Concepción"
    ]
  },
  {
    "name": "Estetica Nataly",
    "scopes": [
      "Concepción"
    ]
  },
  {
    "name": "Piel Canela Spa",
    "scopes": [
      "Concepción"
    ]
  },
  {
    "name": "AGF Dermatología",
    "scopes": [
      "Encarnación"
    ]
  },
  {
    "name": "Carmelitas Spa",
    "scopes": [
      "Encarnación"
    ]
  },
  {
    "name": "Joseph Coiffure",
    "scopes": [
      "Encarnación"
    ]
  },
  {
    "name": "Romi Coiffure",
    "scopes": [
      "Loma Plata"
    ]
  },
  {
    "name": "Bless Boutique Salón",
    "scopes": [
      "Loma Plata"
    ]
  },
  {
    "name": "Ivysco",
    "scopes": [
      "Obligado"
    ]
  },
  {
    "name": "Yessica Steimberger",
    "scopes": [
      "Obligado"
    ]
  },
  {
    "name": "Spa Adriana Morel",
    "scopes": [
      "Salto del Guairá"
    ]
  },
  {
    "name": "Thalia Kehl Estetica",
    "scopes": [
      "Santa Rita"
    ]
  },
  {
    "name": "Marilyn Coiffure",
    "scopes": [
      "Villarrica"
    ]
  },
  {
    "name": "Rick Rod Hair Desing",
    "scopes": [
      "Villarrica"
    ]
  }
];
  const index = (list) => list.map((merchant) => [norm(merchant.name), merchant]);
  const indexed = index(merchantData), route = index(routeData), spa = index(spaData);
  const routeIds = new Set(["31e13cfc5c82f251", "f1dab9236fdae7a2"]);
  const spaIds = new Set(["056a54bf825c7d21", "62bbc6cc7d1e0419", "4a8d64a061eeac15"]);
  const routeDocument = "https://www.beneficiosbancognb.com.py/imagenes/5458_gnb-navidad-01-b%26c-ruta-gastro.pdf";
  const spaDocument = "https://www.beneficiosbancognb.com.py/imagenes/5456_bases-y-condiciones-navidad-todos-los-dias-peluqueriasspa-v2.pdf";
  function apply(promo) {
    if (promo.bank !== "GNB" || promo.terms?.ends_on !== "2026-12-31") return promo;
    const isRoute = promo.source_url === sourcePage.replace(/702$/, "701") && routeIds.has(promo.id);
    const isSpa = promo.source_url === sourcePage.replace(/702$/, "703") && spaIds.has(promo.id);
    if (isRoute || isSpa) return {...promo, source_document_url: isRoute ? routeDocument : spaDocument,
      gnb702Merchants: isRoute ? route : spa, terms:{...promo.terms, starts_on:"2026-12-10"}};
    if (promo.source_url !== sourcePage || !reviewedIds.has(promo.id)) return promo;
    const onlyInstallments = promo.id === "712f1e2d35601b04";
    const limits = (promo.terms.limits || []).filter((limit) => !(onlyInstallments &&
      limit.kind === "minimum" && limit.amount === 250000 && /reintegro/i.test(limit.evidence)));
    return { ...promo, source_document_url: document, gnb702Merchants: indexed,
      caps_and_minimums: onlyInstallments ? limits.map((limit) => limit.evidence).join("; ") : promo.caps_and_minimums,
      raw_detail: onlyInstallments ? promo.raw_detail.replace(/Ticket m[ií]nimo de compra:\s*Gs\.\s*250\.000[^;]*?compras menores no aplican a la promoci[oó]n\.\s*/i, "") : promo.raw_detail,
      terms: { ...promo.terms, starts_on: "2026-12-10", limits },
    };
  }
  function merchantsForQuery(promo, value) {
    const query = norm(value);
    if (!promo.gnb702Merchants || query.length < 3) return [];
    return promo.gnb702Merchants
      .map(([key, merchant]) => ({key, merchant}))
      .filter(({key, merchant}) => (" " + key + " ").includes(" " + query + " ") || merchant.exactSearchAliases?.includes(query))
      .sort((a, b) => (b.key === query) - (a.key === query))
      .map(({merchant}) => merchant);
  }
  function merchantDetail(promo, query) {
    if (!promo.gnb702Merchants) return "";
    const hits = merchantsForQuery(promo, query);
    if (!hits.length) return promo.gnb702Merchants.length + " nombres en el listado oficial. Buscá por comercio y confirmá la sucursal en el PDF.";
    return hits.slice(0, 8).map(({name, scopes}) =>
      name + ": " + (scopes.includes("Todas las sucursales") ? "Todas las sucursales" : scopes.join(", "))
    ).join("; ") + (hits.length > 8 ? ". El resto figura en el PDF." : ".");
  }
  const api = { apply, merchantsForQuery, merchantDetail };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PaybackGnbChristmas = api;
})(typeof window === "undefined" ? globalThis : window);
