import type { Lang } from "@/lib/i18n";

export type MenuBlock = { t?: string; d: string[] };
export type MenuItem = { name: string; blocks: MenuBlock[]; price: string; note?: string };

export type MenusPageCopy = {
  pageTitle: string;
  heroTitle: string;
  glassesAlt: string;
  introLines: readonly [string, string, string, string];
  sectionTitle: string;
  bandTitle: string;
  bandText: string;
  menus: MenuItem[];
};

export const menusCopy: Record<Lang, MenusPageCopy> = {
  es: {
    pageTitle: "Menús para grupos — Restaurante Ferran",
    heroTitle: "Los Menús",
    glassesAlt: "Ilustración de dos copas brindando",
    introLines: [
      "La cocina del Restaurante Ferran es donde nace la inspiración,",
      "el sabor y el buen gusto. El motor de este restaurante en Barcelona",
      "y el lugar donde nuestros cocineros ultiman cada detalle de sus platos",
      "para deleitar el paladar de nuestros clientes.",
    ],
    sectionTitle: "Menús",
    bandTitle: "La mejor comida",
    bandText: "Sabores para compartir.",
    menus: [
      {
        name: "Grupo A",
        blocks: [
          { t: "PARA COMPARTIR", d: ["Pan de coca con jamón ibérico de bellota", "Queso manchego", "Croquetas de pollo", "Chipirones fritos", "Patatas bravas", "Gambas al ajillo"] },
          { t: "SEGUNDO A ESCOGER", d: ["Paella marinera", "Lubina al horno estilo Donosti", "Entrecot de ternera a la brasa"] },
          { t: "POSTRE", d: ["Tarta de queso o tiramisú"] },
          { t: "BEBIDA", d: ["1 botella de vino por 4 personas + 1 agua"] },
        ],
        price: "38,00 € (IVA incl.)",
        note: "* Grupo mínimo 16 personas",
      },
      {
        name: "Grupo B",
        blocks: [
          { t: "PLATOS A ELEGIR", d: ["Melón con jamón", "Sopa de cebolla", "Ensalada con aguacate y gambas"] },
          { t: "SEGUNDO A ESCOGER", d: ["Tronco de merluza al Donosti", "Entrecot de ternera a la brasa"] },
          { t: "POSTRE", d: ["Tarta de la casa o fruta natural"] },
          { t: "BEBIDA", d: ["1 botella de vino por 4 personas + agua"] },
        ],
        price: "35,00 € (IVA incl.)",
        note: "* Grupo mínimo 16 personas",
      },
      {
        name: "Grupo C",
        blocks: [
          { t: "PRIMERO", d: ["Ensalada Ferran", "Sopa de cebolla"] },
          { t: "SEGUNDO", d: ["Paella mixta"] },
          { t: "POSTRE, BEBIDA Y PAN", d: ["1 botella de vino por 4 personas + agua"] },
        ],
        price: "28,50 € (IVA incl.)",
        note: "* Grupo mínimo 16 personas",
      },
      {
        name: "Tapas",
        blocks: [
          { t: "PARA COMPARTIR", d: ["Pan de coca con jamón ibérico", "Pimientos del Padrón", "Croquetas de pollo", "Patatas bravas", "Chipirones fritos", "Cazuelita de gambas al ajillo", "Parrillada de verduras con salsa Romesco", "Chuletón de ternera gallega a la brasa fileteado acompañado de salsa pimienta"] },
          { t: "POSTRE", d: ["Tarta de la casa"] },
          { t: "BEBIDA", d: ["1 botella de vino por 4 personas + agua"] },
        ],
        price: "45,00 € (IVA incl.)",
        note: "* Grupo mínimo 16 personas",
      },
      {
        name: "Menú & Salón",
        blocks: [
          { t: "PARA COMPARTIR", d: ["Pan de coca con tomate y aceite de oliva", "Jamón ibérico de bellota", "Surtido de quesos", "Pulpo a la gallega", "Pimientos del padrón", "Gambas al ajillo"] },
          { t: "SEGUNDO A ESCOGER", d: ["Lenguado de playa a la plancha", "Solomillo de ternera al Oporto"] },
          { t: "POSTRE Y CAFÉ", d: ["Crema catalana / Tarta de la casa"] },
          { t: "BEBIDA", d: ["Bebida, copa de cava y agua"] },
        ],
        price: "50,00 € (IVA incl.)",
        note: "* Grupo mínimo 16 personas",
      },
      {
        name: "Navidad y San Esteban",
        blocks: [
          { t: "APERITIVO", d: ["Pan de coca con tomate y aceite de oliva", "Surtido de embutido ibérico", "Tostada de gamba al ajillo", "Chipirones fritos"] },
          { t: "PLATO A ESCOGER", d: ["Zarzuela de pescado y marisco", "Solomillo de ternera al PX", "Chuleta de cordero a la brasa con all i oli"] },
          { t: "POSTRES", d: ["Tronco de ganache de chocolate de Navidad", "Turrones y barquillos"] },
          { t: "BEBIDA", d: ["Agua y copa de cava"] },
        ],
        price: "52,80 € (IVA incl.)",
        note: "* Para confirmar la reserva, 20 € por persona de paga y señal.",
      },
      {
        name: "Fin de Año",
        blocks: [
          { t: "CÓCTEL DE BIENVENIDA", d: ["Cóctel de bienvenida Kir Royale"] },
          { t: "APERITIVO", d: ["Coca de pan con tomate y jamón ibérico", "Tostada de gambas al ajillo", "Queso manchego", "Chipirones fritos"] },
          { t: "SEGUNDO A ESCOGER", d: ["Filete de lubina al horno con ajo y perejil", "Solomillo de ternera al PX"] },
          { t: "POSTRE", d: ["Macarons Rive Droite", "Surtido de placeres “envies sucrées”", "Café o té"] },
          { t: "BEBIDA Y COTILLÓN", d: ["Copa de cava", "Uvas de la suerte", "Cotillón"] },
        ],
        price: "80,50 € (IVA incl.)",
        note: "* Reserva con paga y señal de 30 € por persona.",
      },
    ],
  },
  ca: {
    pageTitle: "Menús per a grups — Restaurant Ferran",
    heroTitle: "Els Menús",
    glassesAlt: "Il·lustració de dues copes brindant",
    introLines: [
      "La cuina del Restaurant Ferran és on neix la inspiració,",
      "el sabor i el bon gust. El motor d'aquest restaurant a Barcelona",
      "i el lloc on els nostres cuiners ultimen cada detall dels seus plats",
      "per delectar el paladar dels nostres clients.",
    ],
    sectionTitle: "Menús",
    bandTitle: "El millor menjar",
    bandText: "Sabors per compartir.",
    menus: [
      {
        name: "Grup A",
        blocks: [
          { t: "PER COMPARTIR", d: ["Pa de coca amb pernil ibèric de gla", "Formatge manxec", "Croquetes de pollastre", "Xipirons fregits", "Patates braves", "Gambes a l'allet"] },
          { t: "SEGON A ESCOLLIR", d: ["Paella marinera", "Llobarro al forn estil Donosti", "Entrecot de vedella a la brasa"] },
          { t: "POSTRES", d: ["Pastís de formatge o tiramisú"] },
          { t: "BEGUDA", d: ["1 ampolla de vi per a 4 persones + 1 aigua"] },
        ],
        price: "38,00 € (IVA incl.)",
        note: "* Grup mínim 16 persones",
      },
      {
        name: "Grup B",
        blocks: [
          { t: "PLATS PER ESCOLLIR", d: ["Meló amb pernil", "Sopa de ceba", "Amanida amb alvocat i gambes"] },
          { t: "SEGON A ESCOLLIR", d: ["Tronc de lluç a la donostiarra", "Entrecot de vedella a la brasa"] },
          { t: "POSTRES", d: ["Pastís de la casa o fruita natural"] },
          { t: "BEGUDA", d: ["1 ampolla de vi per a 4 persones + aigua"] },
        ],
        price: "35,00 € (IVA incl.)",
        note: "* Grup mínim 16 persones",
      },
      {
        name: "Grup C",
        blocks: [
          { t: "PRIMER", d: ["Amanida Ferran", "Sopa de ceba"] },
          { t: "SEGON", d: ["Paella mixta"] },
          { t: "POSTRES, BEGUDA I PA", d: ["1 ampolla de vi per a 4 persones + aigua"] },
        ],
        price: "28,50 € (IVA incl.)",
        note: "* Grup mínim 16 persones",
      },
      {
        name: "Tapes",
        blocks: [
          { t: "PER COMPARTIR", d: ["Pa de coca amb pernil ibèric", "Pebrots del Padrón", "Croquetes de pollastre", "Patates braves", "Xipirons fregits", "Cassoleta de gambes a l'allet", "Graellada de verdures amb salsa Romesco", "Mitjana de vedella gallega a la brasa filetejada acompanyada de salsa pebre"] },
          { t: "POSTRES", d: ["Pastís de la casa"] },
          { t: "BEGUDA", d: ["1 ampolla de vi per a 4 persones + aigua"] },
        ],
        price: "45,00 € (IVA incl.)",
        note: "* Grup mínim 16 persones",
      },
      {
        name: "Menú & Saló",
        blocks: [
          { t: "PER COMPARTIR", d: ["Pa de coca amb tomàquet i oli d'oliva", "Pernil ibèric de gla", "Assortiment de formatges", "Pop a la gallega", "Pebrots del Padrón", "Gambes a l'allet"] },
          { t: "SEGON A ESCOLLIR", d: ["Llenguado de platja a la planxa", "Filet de vedella al Porto"] },
          { t: "POSTRES I CAFÈ", d: ["Crema catalana / Pastís de la casa"] },
          { t: "BEGUDA", d: ["Beguda, copa de cava i aigua"] },
        ],
        price: "50,00 € (IVA incl.)",
        note: "* Grup mínim 16 persones",
      },
      {
        name: "Nadal i Sant Esteve",
        blocks: [
          { t: "APERITIU", d: ["Pa de coca amb tomàquet i oli d'oliva", "Assortiment d'embotit ibèric", "Torrada de gamba a l'allet", "Xipirons fregits"] },
          { t: "PLAT A ESCOLLIR", d: ["Sarsuela de peix i marisc", "Filet de vedella al PX", "Costella de xai a la brasa amb all i oli"] },
          { t: "POSTRES", d: ["Tronc de ganache de xocolata de Nadal", "Torrons i neules"] },
          { t: "BEGUDA", d: ["Aigua i copa de cava"] },
        ],
        price: "52,80 € (IVA incl.)",
        note: "* Per confirmar la reserva, 20 € per persona de paga i senyal.",
      },
      {
        name: "Cap d'Any",
        blocks: [
          { t: "CÒCTEL DE BENVINGUDA", d: ["Còctel de benvinguda Kir Royale"] },
          { t: "APERITIU", d: ["Coca de pa amb tomàquet i pernil ibèric", "Torrada de gambes a l'allet", "Formatge manxec", "Xipirons fregits"] },
          { t: "SEGON A ESCOLLIR", d: ["Filet de llobarro al forn amb all i julivert", "Filet de vedella al PX"] },
          { t: "POSTRES", d: ["Macarons Rive Droite", "Assortiment de plaers “envies sucrées”", "Cafè o te"] },
          { t: "BEGUDA I COTILLÓ", d: ["Copa de cava", "Raïm de la sort", "Cotilló"] },
        ],
        price: "80,50 € (IVA incl.)",
        note: "* Reserva amb paga i senyal de 30 € per persona.",
      },
    ],
  },
  en: {
    pageTitle: "Group Menus — Restaurante Ferran",
    heroTitle: "Group Menus",
    glassesAlt: "Illustration of two glasses toasting",
    introLines: [
      "The kitchen at Restaurante Ferran is where inspiration,",
      "flavour and good taste are born. The heart of this Barcelona restaurant",
      "and the place where our chefs perfect every detail of their dishes",
      "to delight the palate of our guests.",
    ],
    sectionTitle: "Menus",
    bandTitle: "The finest food",
    bandText: "Flavours made to share.",
    menus: [
      {
        name: "Group A",
        blocks: [
          { t: "TO SHARE", d: ["Coca bread with acorn-fed Iberian ham", "Manchego cheese", "Chicken croquettes", "Fried baby squid", "Patatas bravas", "Garlic prawns"] },
          { t: "MAIN COURSE TO CHOOSE", d: ["Seafood paella", "Baked sea bass Donosti style", "Grilled beef entrecote"] },
          { t: "DESSERT", d: ["Cheesecake or tiramisu"] },
          { t: "DRINKS", d: ["1 bottle of wine per 4 guests + 1 water"] },
        ],
        price: "38,00 € (VAT incl.)",
        note: "* Minimum group of 16 guests",
      },
      {
        name: "Group B",
        blocks: [
          { t: "STARTERS TO CHOOSE", d: ["Melon with Iberian ham", "Onion soup", "Avocado and prawn salad"] },
          { t: "MAIN COURSE TO CHOOSE", d: ["Hake loin Donosti style", "Grilled beef entrecote"] },
          { t: "DESSERT", d: ["House cake or fresh fruit"] },
          { t: "DRINKS", d: ["1 bottle of wine per 4 guests + water"] },
        ],
        price: "35,00 € (VAT incl.)",
        note: "* Minimum group of 16 guests",
      },
      {
        name: "Group C",
        blocks: [
          { t: "STARTER", d: ["Ferran salad", "Onion soup"] },
          { t: "MAIN COURSE", d: ["Mixed paella"] },
          { t: "DESSERT, DRINKS & BREAD", d: ["1 bottle of wine per 4 guests + water"] },
        ],
        price: "28,50 € (VAT incl.)",
        note: "* Minimum group of 16 guests",
      },
      {
        name: "Tapas",
        blocks: [
          { t: "TO SHARE", d: ["Coca bread with Iberian ham", "Padrón green peppers", "Chicken croquettes", "Patatas bravas", "Fried baby squid", "Garlic prawns casserole", "Grilled vegetables with Romesco sauce", "Chargrilled sliced Galician beef T-bone with pepper sauce"] },
          { t: "DESSERT", d: ["House cake"] },
          { t: "DRINKS", d: ["1 bottle of wine per 4 guests + water"] },
        ],
        price: "45,00 € (VAT incl.)",
        note: "* Minimum group of 16 guests",
      },
      {
        name: "Menu & Lounge",
        blocks: [
          { t: "TO SHARE", d: ["Coca bread with tomato and olive oil", "Acorn-fed Iberian ham", "Cheese assortment", "Galician octopus", "Padrón green peppers", "Garlic prawns"] },
          { t: "MAIN COURSE TO CHOOSE", d: ["Grilled beach sole", "Beef tenderloin in Port wine sauce"] },
          { t: "DESSERT & COFFEE", d: ["Crema catalana / House cake"] },
          { t: "DRINKS", d: ["Drink, glass of cava and water"] },
        ],
        price: "50,00 € (VAT incl.)",
        note: "* Minimum group of 16 guests",
      },
      {
        name: "Christmas & St. Stephen's",
        blocks: [
          { t: "APPETISER", d: ["Coca bread with tomato and olive oil", "Assorted Iberian cured meats", "Garlic prawn toast", "Fried baby squid"] },
          { t: "MAIN COURSE TO CHOOSE", d: ["Fish and seafood zarzuela", "Beef tenderloin in Pedro Ximénez sauce", "Chargrilled lamb chop with alioli"] },
          { t: "DESSERTS", d: ["Christmas chocolate ganache yule log", "Traditional turrón and wafer rolls"] },
          { t: "DRINKS", d: ["Water and glass of cava"] },
        ],
        price: "52,80 € (VAT incl.)",
        note: "* To confirm the reservation, a €20 per person deposit is required.",
      },
      {
        name: "New Year's Eve",
        blocks: [
          { t: "WELCOME COCKTAIL", d: ["Kir Royale welcome cocktail"] },
          { t: "APPETISER", d: ["Coca bread with tomato and Iberian ham", "Garlic prawn toast", "Manchego cheese", "Fried baby squid"] },
          { t: "MAIN COURSE TO CHOOSE", d: ["Baked sea bass fillet with garlic and parsley", "Beef tenderloin in Pedro Ximénez sauce"] },
          { t: "DESSERT", d: ["Rive Droite macarons", "Assortment of sweet treats “envies sucrées”", "Coffee or tea"] },
          { t: "DRINKS & PARTY FAVOURS", d: ["Glass of cava", "Lucky New Year grapes", "Party favours"] },
        ],
        price: "80,50 € (VAT incl.)",
        note: "* Reservation requires a €30 per person deposit.",
      },
    ],
  },
  fr: {
    pageTitle: "Menus pour groupes — Restaurante Ferran",
    heroTitle: "Les Menus",
    glassesAlt: "Illustration de deux verres qui trinquent",
    introLines: [
      "La cuisine du Restaurante Ferran est le lieu où naissent l'inspiration,",
      "la saveur et le bon goût. Le moteur de ce restaurant à Barcelone",
      "et l'endroit où nos cuisiniers peaufinent chaque détail de leurs plats",
      "pour ravir le palais de nos clients.",
    ],
    sectionTitle: "Menus",
    bandTitle: "La meilleure cuisine",
    bandText: "Des saveurs à partager.",
    menus: [
      {
        name: "Groupe A",
        blocks: [
          { t: "À PARTAGER", d: ["Pain de coca au jambon ibérique de bellota", "Fromage manchego", "Croquettes de poulet", "Chipirons frits", "Patatas bravas", "Crevettes à l'ail"] },
          { t: "PLAT AU CHOIX", d: ["Paella aux fruits de mer", "Bar au four façon Donosti", "Entrecôte de bœuf grillée à la braise"] },
          { t: "DESSERT", d: ["Cheesecake ou tiramisu"] },
          { t: "BOISSON", d: ["1 bouteille de vin pour 4 personnes + 1 eau"] },
        ],
        price: "38,00 € (TVA incl.)",
        note: "* Groupe minimum de 16 personnes",
      },
      {
        name: "Groupe B",
        blocks: [
          { t: "ENTRÉES AU CHOIX", d: ["Melon au jambon", "Soupe à l'oignon", "Salade à l'avocat et aux crevettes"] },
          { t: "PLAT AU CHOIX", d: ["Dos de merlu façon Donosti", "Entrecôte de bœuf grillée à la braise"] },
          { t: "DESSERT", d: ["Gâteau maison ou fruits frais"] },
          { t: "BOISSON", d: ["1 bouteille de vin pour 4 personnes + eau"] },
        ],
        price: "35,00 € (TVA incl.)",
        note: "* Groupe minimum de 16 personnes",
      },
      {
        name: "Groupe C",
        blocks: [
          { t: "ENTRÉE", d: ["Salade Ferran", "Soupe à l'oignon"] },
          { t: "PLAT", d: ["Paella mixte"] },
          { t: "DESSERT, BOISSON ET PAIN", d: ["1 bouteille de vin pour 4 personnes + eau"] },
        ],
        price: "28,50 € (TVA incl.)",
        note: "* Groupe minimum de 16 personnes",
      },
      {
        name: "Tapas",
        blocks: [
          { t: "À PARTAGER", d: ["Pain de coca au jambon ibérique", "Poivrons de Padrón", "Croquettes de poulet", "Patatas bravas", "Chipirons frits", "Cassolette de crevettes à l'ail", "Légumes grillés sauce Romesco", "Côte de bœuf de Galice grillée et tranchée, sauce au poivre"] },
          { t: "DESSERT", d: ["Gâteau maison"] },
          { t: "BOISSON", d: ["1 bouteille de vin pour 4 personnes + eau"] },
        ],
        price: "45,00 € (TVA incl.)",
        note: "* Groupe minimum de 16 personnes",
      },
      {
        name: "Menu & Salon",
        blocks: [
          { t: "À PARTAGER", d: ["Pain de coca à la tomate et à l'huile d'olive", "Jambon ibérique de bellota", "Assortiment de fromages", "Poulpe à la galicienne", "Poivrons de Padrón", "Crevettes à l'ail"] },
          { t: "PLAT AU CHOIX", d: ["Sole de plage à la plancha", "Filet de bœuf au Porto"] },
          { t: "DESSERT ET CAFÉ", d: ["Crème catalane / Gâteau maison"] },
          { t: "BOISSON", d: ["Boisson, coupe de cava et eau"] },
        ],
        price: "50,00 € (TVA incl.)",
        note: "* Groupe minimum de 16 personnes",
      },
      {
        name: "Noël et Saint-Étienne",
        blocks: [
          { t: "APÉRITIF", d: ["Pain de coca à la tomate et à l'huile d'olive", "Assortiment de charcuterie ibérique", "Toast de crevettes à l'ail", "Chipirons frits"] },
          { t: "PLAT AU CHOIX", d: ["Zarzuela de poissons et fruits de mer", "Filet de bœuf au PX", "Côtelette d'agneau à la braise avec aïoli"] },
          { t: "DESSERTS", d: ["Bûche de Noël ganache au chocolat", "Tourons et gaufrettes"] },
          { t: "BOISSON", d: ["Eau et coupe de cava"] },
        ],
        price: "52,80 € (TVA incl.)",
        note: "* Pour confirmer la réservation, un acompte de 20 € par personne est demandé.",
      },
      {
        name: "Réveillon du Nouvel An",
        blocks: [
          { t: "COCKTAIL DE BIENVENUE", d: ["Cocktail de bienvenue Kir Royale"] },
          { t: "APÉRITIF", d: ["Pain de coca à la tomate et jambon ibérique", "Toast de crevettes à l'ail", "Fromage manchego", "Chipirons frits"] },
          { t: "PLAT AU CHOIX", d: ["Filet de bar au four à l'ail et au persil", "Filet de bœuf au PX"] },
          { t: "DESSERT", d: ["Macarons Rive Droite", "Assortiment de douceurs « envies sucrées »", "Café ou thé"] },
          { t: "BOISSON ET COTILLONS", d: ["Coupe de cava", "Raisins porte-bonheur", "Cotillons"] },
        ],
        price: "80,50 € (TVA incl.)",
        note: "* Réservation avec acompte de 30 € par personne.",
      },
    ],
  },
};