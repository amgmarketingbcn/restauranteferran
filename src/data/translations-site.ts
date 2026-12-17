import type { Lang } from "@/lib/i18n";

export type SiteCopy = {
  nav: {
    home: string;
    restaurant: string;
    gallery: string;
    carta: string;
    menus: string;
    contact: string;
    reserve: string;
    openMenu: string;
    mainNavLabel: string;
    langLabel: string;
    goHome: string;
  };
  hero: {
    restaurantWord: string;
    alt: string;
    bandAlt: string;
  };
  reservation: {
    title: string;
    sentTitle: string;
    sentPrefix: string;
    sentSuffix: string;
    newReservation: string;
    name: string;
    email: string;
    date: string;
    time: string;
    guests: string;
    phone: string;
    allergies: string;
    allergiesPlaceholder: string;
    submit: string;
    error: string;
  };
  footer: {
    contact: string;
    addressLine1: string;
    hours: string;
    hoursText: string;
    follow: string;
    legalNotice: string;
    privacyPolicy: string;
    cookiePolicy: string;
  };
  home: {
    pageTitle: string;
    prawnAlt: string;
    intro: string;
    ctaAbout: string;
    cartaTitle: string;
    cartaText: string;
    menusTitle: string;
    menusText: string;
    seeMore: string;
    awardTitle: string;
    awardBestAlt: string;
    awardRecAlt: string;
    galleryAria: string;
    galleryAlt: string;
  };
  restaurant: {
    pageTitle: string;
    heroTitle: string;
    kitchenTitle: string;
    kitchenP1: string;
    kitchenP2: string;
    pillars: readonly [string, string, string];
    chefAlt: string;
    chefTitle: string;
    chefP1: string;
    chefP2: string;
    chefP3Line1: string;
    chefP3Line2: string;
  };
  gallery: {
    pageTitle: string;
    titleLine1: string;
    titleLine2: string;
    imageAlt: string;
  };
  contact: {
    pageTitle: string;
    heroTitle: string;
    findUs: string;
    hours: string;
    everyDay: string;
    dec24: string;
    mapAria: string;
    mapAlt: string;
    policyTitle: string;
    policyIntro1: string;
    policyIntro2: string;
    policyPoint1: string;
    policyPoint2Prefix: string;
    policyPoint2Bold: string;
    policyPoint2Suffix: string;
    policyPoint3Prefix: string;
    policyPoint3Bold1: string;
    policyPoint3Bold2: string;
    policyPoint4: string;
  };
};

export const siteCopy: Record<Lang, SiteCopy> = {
  es: {
    nav: {
      home: "INICIO",
      restaurant: "EL RESTAURANTE",
      gallery: "GALERÍA",
      carta: "LA CARTA",
      menus: "MENÚ",
      contact: "CONTACTO",
      reserve: "RESERVA",
      openMenu: "Abrir menú",
      mainNavLabel: "Navegación principal",
      langLabel: "Seleccionar idioma",
      goHome: "Ir a la página de inicio",
    },
    hero: {
      restaurantWord: "Restaurante",
      alt: "Restaurante Ferran en Barcelona",
      bandAlt: "Plato de la cocina mediterránea de Ferran",
    },
    reservation: {
      title: "Reserva tu mesa",
      sentTitle: "Solicitud preparada",
      sentPrefix: "Llámanos al",
      sentSuffix: "para confirmar tu mesa.",
      newReservation: "Nueva reserva",
      name: "Nombre",
      email: "Correo electrónico",
      date: "Fecha",
      time: "Hora",
      guests: "Personas",
      phone: "Teléfono",
      allergies: "Alergias o intolerancias de algún comensal",
      allergiesPlaceholder: "Indícanos si algún comensal tiene alguna alergia o intolerancia",
      submit: "SOLICITAR RESERVA",
      error: "No hemos podido enviar la reserva. Vuelve a intentarlo o llámanos al 935 005 585.",
    },
    footer: {
      contact: "CONTACTO",
      addressLine1: "Calle de Ferran, 24-26",
      hours: "HORARIO",
      hoursText: "Todos los días 10:00 – 24:00h",
      follow: "SÍGUENOS",
      legalNotice: "Aviso legal",
      privacyPolicy: "Política de privacidad",
      cookiePolicy: "Política de cookies",
    },
    home: {
      pageTitle: "Restaurante Ferran — Paella en Barcelona",
      prawnAlt: "Ilustración de una gamba",
      intro: "La cocina del Restaurante Ferran es donde nace la inspiración, el sabor y el buen gusto. El motor de este restaurante en Barcelona y el lugar donde nuestros cocineros ultiman cada detalle de sus platos para deleitar el paladar de nuestros clientes.",
      ctaAbout: "CONÓCENOS",
      cartaTitle: "La Carta",
      cartaText: "Especialistas en gastronomía española.",
      menusTitle: "Menús",
      menusText: "Descubre nuestros menús para grupos.",
      seeMore: "VER MÁS",
      awardTitle: "Restaurante premiado",
      awardBestAlt: "Premio mejor restaurante",
      awardRecAlt: "Restaurante recomendado",
      galleryAria: "Galería del Restaurante Ferran",
      galleryAlt: "Galería Ferran",
    },
    restaurant: {
      pageTitle: "El Restaurante — Restaurante Ferran",
      heroTitle: "El Restaurante",
      kitchenTitle: "Nuestra Cocina",
      kitchenP1: "La cocina del Restaurante Ferran es donde nace la inspiración, el sabor y el buen gusto, el motor del restaurante y el lugar donde nuestros cocineros ultiman cada detalle de sus platos para deleitar el paladar de nuestros clientes.",
      kitchenP2: "Para ello, ofrecemos productos frescos de la máxima calidad, cuidando siempre la selección de cada uno de ellos y elaborando cada plato de manera tradicional, con los métodos más modernos pero siempre respetando las raíces de la dieta mediterránea y la gastronomía española.",
      pillars: ["Ingredientes frescos", "Cocina auténtica", "Servicio inmejorable"],
      chefAlt: "El chef Antonio del Restaurante Ferran",
      chefTitle: "El Chef",
      chefP1: "Somos especialistas en cocina mediterránea.",
      chefP2: "El chef Antonio cuenta con 50 años de experiencia; podría decirse que su sala de juegos estuvo entre fogones. Multidisciplinar y enciclopédico de la gastronomía española, su experiencia se ha forjado en toda la costa española convirtiéndolo en un experto en arroces y en los frutos de nuestros mares. Dirige las cocinas del Restaurante Ferran transmitiendo sus conocimientos a cada uno de sus cocineros y dando alma a la dieta mediterránea que ofrecemos a nuestros clientes.",
      chefP3Line1: "En nuestro restaurante en Barcelona somos especialistas en cocina mediterránea,",
      chefP3Line2: "sobre todo en la tradicional paella. ¡Te esperamos!",
    },
    gallery: {
      pageTitle: "Galería — Restaurante Ferran",
      titleLine1: "La",
      titleLine2: "galería",
      imageAlt: "Plato y ambiente del Restaurante Ferran",
    },
    contact: {
      pageTitle: "Contacto y reservas — Restaurante Ferran",
      heroTitle: "Contacto",
      findUs: "Nos encontrarás",
      hours: "Horario",
      everyDay: "Todos los días",
      dec24: "24 de diciembre",
      mapAria: "Abrir Restaurante Ferran en Google Maps",
      mapAlt: "Mapa de ubicación del Restaurante Ferran",
      policyTitle: "Política de reservas",
      policyIntro1: "Estimados clientes, con el objetivo de garantizar la mejor organización del evento",
      policyIntro2: "les rogamos presten atención a estos puntos importantes:",
      policyPoint1: "Las reservas de grupo requieren una petición y confirmación vía email.",
      policyPoint2Prefix: "Para garantizar la reserva es imprescindible hacer un ",
      policyPoint2Bold: "prepago",
      policyPoint2Suffix: " antes del evento.",
      policyPoint3Prefix: "Los menús de grupo requieren de una previsión, por este motivo ",
      policyPoint3Bold1: "necesitamos la",
      policyPoint3Bold2: "confirmación de los segundos platos vía email con 3 días de antelación.",
      policyPoint4: "Rogamos revisen condiciones de pago y política de cancelación.",
    },
  },
  ca: {
    nav: {
      home: "INICI",
      restaurant: "EL RESTAURANT",
      gallery: "GALERIA",
      carta: "LA CARTA",
      menus: "MENÚ",
      contact: "CONTACTE",
      reserve: "RESERVA",
      openMenu: "Obrir menú",
      mainNavLabel: "Navegació principal",
      langLabel: "Seleccionar idioma",
      goHome: "Anar a la pàgina d'inici",
    },
    hero: {
      restaurantWord: "Restaurant",
      alt: "Restaurant Ferran a Barcelona",
      bandAlt: "Plat de la cuina mediterrània de Ferran",
    },
    reservation: {
      title: "Reserva la teva taula",
      sentTitle: "Sol·licitud preparada",
      sentPrefix: "Truca'ns al",
      sentSuffix: "per confirmar la teva taula.",
      newReservation: "Nova reserva",
      name: "Nom",
      email: "Correu electrònic",
      date: "Data",
      time: "Hora",
      guests: "Persones",
      phone: "Telèfon",
      allergies: "Al·lèrgies o intoleràncies d'algun comensal",
      allergiesPlaceholder: "Indica'ns si algun comensal té alguna al·lèrgia o intolerància",
      submit: "SOL·LICITAR RESERVA",
      error: "No hem pogut enviar la reserva. Torna-ho a provar o truca'ns al 935 005 585.",
    },
    footer: {
      contact: "CONTACTE",
      addressLine1: "Carrer de Ferran, 24-26",
      hours: "HORARI",
      hoursText: "Tots els dies 10:00 – 24:00h",
      follow: "SEGUEIX-NOS",
      legalNotice: "Avís legal",
      privacyPolicy: "Política de privacitat",
      cookiePolicy: "Política de cookies",
    },
    home: {
      pageTitle: "Restaurant Ferran — Paella a Barcelona",
      prawnAlt: "Il·lustració d'una gamba",
      intro: "La cuina del Restaurant Ferran és on neix la inspiració, el sabor i el bon gust. El motor d'aquest restaurant a Barcelona i el lloc on els nostres cuiners ultimen cada detall dels seus plats per delectar el paladar dels nostres clients.",
      ctaAbout: "CONEIX-NOS",
      cartaTitle: "La Carta",
      cartaText: "Especialistes en gastronomia espanyola.",
      menusTitle: "Menús",
      menusText: "Descobreix els nostres menús per a grups.",
      seeMore: "VEURE MÉS",
      awardTitle: "Restaurant premiat",
      awardBestAlt: "Premi millor restaurant",
      awardRecAlt: "Restaurant recomanat",
      galleryAria: "Galeria del Restaurant Ferran",
      galleryAlt: "Galeria Ferran",
    },
    restaurant: {
      pageTitle: "El Restaurant — Restaurant Ferran",
      heroTitle: "El Restaurant",
      kitchenTitle: "La Nostra Cuina",
      kitchenP1: "La cuina del Restaurant Ferran és on neix la inspiració, el sabor i el bon gust, el motor del restaurant i el lloc on els nostres cuiners ultimen cada detall dels seus plats per a delectar el paladar dels nostres clients.",
      kitchenP2: "Per a això, oferim productes frescos de la màxima qualitat, cuidant sempre la selecció de cadascun d’ells i elaborant cada plat de manera tradicional, amb els mètodes més moderns però sempre respectant les arrels de la dieta mediterrània i la gastronomia espanyola.",
      pillars: ["Ingredients frescos", "Cuina autèntica", "Servei immillorable"],
      chefAlt: "El xef Antonio del Restaurant Ferran",
      chefTitle: "El Xef",
      chefP1: "Som especialistes en cuina mediterrània.",
      chefP2: "El xef Antonio compta a 50 anys d’experiència, es podria dir que la seva sala de jocs va ser entre fogons, multidisciplinària e enciclopèdic de la gastronomia espanyola, la seva experiència ha estat conreada en tota la costa espanyola fent-ho un expert en arrossos i els fruits de les nostres mars. Dirigeix les cuines del Restaurant Ferran transmetent els seus coneixements a cadascun dels seus cuiners donant-li ànima a la dieta mediterrània que oferim als nostres clients.",
      chefP3Line1: "En el nostre restaurant a Barcelona som especialistes en la cuina mediterrània,",
      chefP3Line2: "sobretot de la tradicional paella. T’esperem!",
    },
    gallery: {
      pageTitle: "Galeria — Restaurant Ferran",
      titleLine1: "La",
      titleLine2: "galeria",
      imageAlt: "Plat i ambient del Restaurant Ferran",
    },
    contact: {
      pageTitle: "Contacte i reserves — Restaurant Ferran",
      heroTitle: "Contacte",
      findUs: "Ens trobaràs",
      hours: "Horari",
      everyDay: "Tots els dies",
      dec24: "24 de desembre",
      mapAria: "Obrir Restaurant Ferran a Google Maps",
      mapAlt: "Mapa d'ubicació del Restaurant Ferran",
      policyTitle: "Política de reserves",
      policyIntro1: "Estimats clients, amb l'objectiu de garantir la millor organització de l'esdeveniment",
      policyIntro2: "us preguem que presteu atenció a aquests punts importants:",
      policyPoint1: "Les reserves de grup requereixen una petició i confirmació via email.",
      policyPoint2Prefix: "Per garantir la reserva és imprescindible fer un ",
      policyPoint2Bold: "prepagament",
      policyPoint2Suffix: " abans de l'esdeveniment.",
      policyPoint3Prefix: "Els menús de grup requereixen una previsió, per aquest motiu ",
      policyPoint3Bold1: "necessitem la",
      policyPoint3Bold2: "confirmació dels segons plats via email amb 3 dies d'antelació.",
      policyPoint4: "Preguem que reviseu les condicions de pagament i la política de cancel·lació.",
    },
  },
  en: {
    nav: {
      home: "HOME",
      restaurant: "THE RESTAURANT",
      gallery: "GALLERY",
      carta: "MENU",
      menus: "GROUP MENUS",
      contact: "CONTACT",
      reserve: "BOOK",
      openMenu: "Open menu",
      mainNavLabel: "Main navigation",
      langLabel: "Select language",
      goHome: "Go to home page",
    },
    hero: {
      restaurantWord: "Restaurant",
      alt: "Restaurante Ferran in Barcelona",
      bandAlt: "Mediterranean dish at Restaurante Ferran",
    },
    reservation: {
      title: "Book your table",
      sentTitle: "Request prepared",
      sentPrefix: "Call us at",
      sentSuffix: "to confirm your table.",
      newReservation: "New reservation",
      name: "Name",
      email: "Email",
      date: "Date",
      time: "Time",
      guests: "Guests",
      phone: "Phone",
      allergies: "Allergies or food intolerances",
      allergiesPlaceholder: "Let us know if any guest has allergies or food intolerances",
      submit: "REQUEST RESERVATION",
      error: "We couldn't send your reservation. Please try again or call us at 935 005 585.",
    },
    footer: {
      contact: "CONTACT",
      addressLine1: "Calle de Ferran, 24-26",
      hours: "OPENING HOURS",
      hoursText: "Every day 10:00 – 24:00",
      follow: "FOLLOW US",
      legalNotice: "Legal notice",
      privacyPolicy: "Privacy policy",
      cookiePolicy: "Cookie policy",
    },
    home: {
      pageTitle: "Restaurante Ferran — Paella in Barcelona",
      prawnAlt: "Illustration of a prawn",
      intro: "The kitchen at Restaurante Ferran is where inspiration, flavour and good taste are born. It is the heart of our restaurant in Barcelona and the place where our chefs perfect every detail of their dishes to delight our guests.",
      ctaAbout: "ABOUT US",
      cartaTitle: "The Menu",
      cartaText: "Specialists in Spanish gastronomy.",
      menusTitle: "Group Menus",
      menusText: "Discover our set menus for groups.",
      seeMore: "SEE MORE",
      awardTitle: "Award-winning restaurant",
      awardBestAlt: "Best restaurant award",
      awardRecAlt: "Recommended restaurant award",
      galleryAria: "Restaurante Ferran gallery",
      galleryAlt: "Ferran gallery",
    },
    restaurant: {
      pageTitle: "The Restaurant — Restaurante Ferran",
      heroTitle: "The Restaurant",
      kitchenTitle: "Our Kitchen",
      kitchenP1: "The kitchen at Restaurante Ferran is where inspiration, flavour and good taste are born—the heart of the restaurant and the place where our chefs perfect every detail of their dishes to delight our guests.",
      kitchenP2: "To achieve this, we offer fresh produce of the highest quality, carefully selecting every ingredient and preparing each dish in the traditional way, using modern methods while always respecting the roots of the Mediterranean diet and Spanish gastronomy.",
      pillars: ["Fresh ingredients", "Authentic cuisine", "Outstanding service"],
      chefAlt: "Chef Antonio at Restaurante Ferran",
      chefTitle: "The Chef",
      chefP1: "We are specialists in Mediterranean cuisine.",
      chefP2: "Chef Antonio has 50 years of experience—one could say he grew up among the stoves. Versatile and encyclopaedic in Spanish gastronomy, his experience was forged along the entire Spanish coast, making him an expert in rice dishes and the fruits of our seas. He leads the kitchens of Restaurante Ferran, passing on his craft to every chef and giving soul to the Mediterranean cuisine we serve our guests.",
      chefP3Line1: "At our restaurant in Barcelona we specialise in Mediterranean cuisine,",
      chefP3Line2: "especially traditional paella. We look forward to welcoming you!",
    },
    gallery: {
      pageTitle: "Gallery — Restaurante Ferran",
      titleLine1: "The",
      titleLine2: "gallery",
      imageAlt: "Dish and atmosphere at Restaurante Ferran",
    },
    contact: {
      pageTitle: "Contact & Reservations — Restaurante Ferran",
      heroTitle: "Contact",
      findUs: "Find us",
      hours: "Opening hours",
      everyDay: "Every day",
      dec24: "24 December",
      mapAria: "Open Restaurante Ferran in Google Maps",
      mapAlt: "Location map of Restaurante Ferran",
      policyTitle: "Reservation policy",
      policyIntro1: "Dear guests, in order to ensure the best organisation of your event",
      policyIntro2: "please pay attention to these important points:",
      policyPoint1: "Group reservations require a request and confirmation by email.",
      policyPoint2Prefix: "To guarantee the reservation, a ",
      policyPoint2Bold: "prepayment",
      policyPoint2Suffix: " is required before the event.",
      policyPoint3Prefix: "Group menus require advance preparation, so ",
      policyPoint3Bold1: "we need confirmation",
      policyPoint3Bold2: "of the main courses by email 3 days in advance.",
      policyPoint4: "Please review our payment terms and cancellation policy.",
    },
  },
  fr: {
    nav: {
      home: "ACCUEIL",
      restaurant: "LE RESTAURANT",
      gallery: "GALERIE",
      carta: "LA CARTE",
      menus: "MENUS",
      contact: "CONTACT",
      reserve: "RÉSERVER",
      openMenu: "Ouvrir le menu",
      mainNavLabel: "Navigation principale",
      langLabel: "Choisir la langue",
      goHome: "Aller à la page d'accueil",
    },
    hero: {
      restaurantWord: "Restaurant",
      alt: "Restaurante Ferran à Barcelone",
      bandAlt: "Plat de la cuisine méditerranéenne de Ferran",
    },
    reservation: {
      title: "Réservez votre table",
      sentTitle: "Demande prête",
      sentPrefix: "Appelez-nous au",
      sentSuffix: "pour confirmer votre table.",
      newReservation: "Nouvelle réservation",
      name: "Nom",
      email: "E-mail",
      date: "Date",
      time: "Heure",
      guests: "Personnes",
      phone: "Téléphone",
      allergies: "Allergies ou intolérances d'un convive",
      allergiesPlaceholder: "Indiquez-nous si un convive souffre d'une allergie ou d'une intolérance",
      submit: "DEMANDER UNE RÉSERVATION",
      error: "Nous n'avons pas pu envoyer votre réservation. Réessayez ou appelez-nous au 935 005 585.",
    },
    footer: {
      contact: "CONTACT",
      addressLine1: "Calle de Ferran, 24-26",
      hours: "HORAIRES",
      hoursText: "Tous les jours 10h00 – 24h00",
      follow: "SUIVEZ-NOUS",
      legalNotice: "Mentions légales",
      privacyPolicy: "Politique de confidentialité",
      cookiePolicy: "Politique de cookies",
    },
    home: {
      pageTitle: "Restaurante Ferran — Paella à Barcelone",
      prawnAlt: "Illustration d'une crevette",
      intro: "La cuisine du Restaurante Ferran est le lieu où naissent l'inspiration, la saveur et le bon goût. Le moteur de ce restaurant à Barcelone et l'endroit où nos cuisiniers peaufinent chaque détail de leurs plats pour ravir le palais de nos clients.",
      ctaAbout: "DÉCOUVREZ-NOUS",
      cartaTitle: "La Carte",
      cartaText: "Spécialistes de la gastronomie espagnole.",
      menusTitle: "Menus",
      menusText: "Découvrez nos menus pour groupes.",
      seeMore: "VOIR PLUS",
      awardTitle: "Restaurant primé",
      awardBestAlt: "Prix du meilleur restaurant",
      awardRecAlt: "Restaurant recommandé",
      galleryAria: "Galerie du Restaurante Ferran",
      galleryAlt: "Galerie Ferran",
    },
    restaurant: {
      pageTitle: "Le Restaurant — Restaurante Ferran",
      heroTitle: "Le Restaurant",
      kitchenTitle: "Notre Cuisine",
      kitchenP1: "La cuisine du Restaurante Ferran est le lieu où naissent l'inspiration, la saveur et le bon goût, le moteur du restaurant et l'endroit où nos cuisiniers peaufinent chaque détail de leurs plats pour ravir le palais de nos clients.",
      kitchenP2: "Pour cela, nous proposons des produits frais de la plus haute qualité, en soignant toujours la sélection de chacun d'eux et en élaborant chaque plat de manière traditionnelle, avec les méthodes les plus modernes mais toujours dans le respect des racines du régime méditerranéen et de la gastronomie espagnole.",
      pillars: ["Ingrédients frais", "Cuisine authentique", "Service irréprochable"],
      chefAlt: "Le chef Antonio du Restaurante Ferran",
      chefTitle: "Le Chef",
      chefP1: "Nous sommes spécialistes de la cuisine méditerranéenne.",
      chefP2: "Le chef Antonio compte 50 ans d'expérience ; on pourrait dire que son terrain de jeu a toujours été derrière les fourneaux. Polyvalent et véritable encyclopédie de la gastronomie espagnole, son savoir-faire s'est forgé tout au long de la côte espagnole, faisant de lui un expert des riz et des fruits de nos mers. Il dirige les cuisines du Restaurante Ferran en transmettant son savoir à chacun de ses cuisiniers et en donnant une âme à la cuisine méditerranéenne que nous offrons à nos clients.",
      chefP3Line1: "Dans notre restaurant à Barcelone, nous sommes spécialistes de la cuisine méditerranéenne,",
      chefP3Line2: "en particulier de la paella traditionnelle. Nous vous attendons !",
    },
    gallery: {
      pageTitle: "Galerie — Restaurante Ferran",
      titleLine1: "La",
      titleLine2: "galerie",
      imageAlt: "Plat et ambiance du Restaurante Ferran",
    },
    contact: {
      pageTitle: "Contact et réservations — Restaurante Ferran",
      heroTitle: "Contact",
      findUs: "Nous trouver",
      hours: "Horaires",
      everyDay: "Tous les jours",
      dec24: "24 décembre",
      mapAria: "Ouvrir Restaurante Ferran dans Google Maps",
      mapAlt: "Plan d'accès du Restaurante Ferran",
      policyTitle: "Politique de réservation",
      policyIntro1: "Chers clients, afin de garantir la meilleure organisation de votre événement,",
      policyIntro2: "nous vous prions de prêter attention à ces points importants :",
      policyPoint1: "Les réservations de groupe nécessitent une demande et une confirmation par e-mail.",
      policyPoint2Prefix: "Pour garantir la réservation, un ",
      policyPoint2Bold: "prépaiement",
      policyPoint2Suffix: " est indispensable avant l'événement.",
      policyPoint3Prefix: "Les menus de groupe nécessitent une organisation préalable ; c'est pourquoi ",
      policyPoint3Bold1: "nous avons besoin de la",
      policyPoint3Bold2: "confirmation des plats principaux par e-mail 3 jours à l'avance.",
      policyPoint4: "Nous vous prions de consulter les conditions de paiement et la politique d'annulation.",
    },
  },
};