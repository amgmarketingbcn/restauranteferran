import type { Lang } from "@/lib/i18n";

export type LegalNoticeCopy = {
  pageTitle: string;
  heroTitle: string;
  intro: string;
  ownerHeading: string;
  ownerLabel: string;
  cifLabel: string;
  addressLabel: string;
  phoneLabel: string;
  emailLabel: string;
  sections: readonly { heading: string; text: string }[];
};

export type PrivacyCopy = {
  pageTitle: string;
  heroTitle: string;
  intro: string;
  controllerHeading: string;
  controllerLabel: string;
  cifLabel: string;
  addressLabel: string;
  contactLabel: string;
  sections: readonly { heading: string; text: string }[];
  rightsHeading: string;
  rightsBeforeEmail: string;
  rightsAfterEmail: string;
  securityHeading: string;
  securityText: string;
};

export type CookiesCopy = {
  pageTitle: string;
  heroTitle: string;
  intro: string;
  controllerHeading: string;
  controllerBefore: string;
  controllerAfter: string;
  whatHeading: string;
  whatText: string;
  usedHeading: string;
  tableType: string;
  tablePurpose: string;
  types: readonly (readonly [string, string])[];
  sections: readonly { heading: string; text: string }[];
};

export const legalNoticeCopy: Record<Lang, LegalNoticeCopy> = {
  es: {
    pageTitle: "Aviso legal — Restaurante Ferran",
    heroTitle: "Aviso Legal",
    intro: "En cumplimiento de la normativa vigente, se informa de los datos identificativos del titular de este sitio web.",
    ownerHeading: "Titularidad del sitio web",
    ownerLabel: "Titular:",
    cifLabel: "CIF:",
    addressLabel: "Domicilio:",
    phoneLabel: "Teléfono:",
    emailLabel: "Correo electrónico:",
    sections: [
      { heading: "Condiciones de uso", text: "El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de estas condiciones. El usuario se compromete a utilizar la web, sus contenidos y servicios de conformidad con la ley, la buena fe y el orden público." },
      { heading: "Propiedad intelectual e industrial", text: "Los textos, fotografías, imágenes, diseño, software y demás contenidos de esta web son titularidad de HOSTELERIA JIAJING S.L. o se utilizan con la autorización correspondiente. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización previa." },
      { heading: "Responsabilidad", text: "El titular no garantiza la inexistencia de errores u omisiones en los contenidos ni la disponibilidad permanente del sitio. Tampoco se responsabiliza de los daños derivados de interferencias, interrupciones, virus informáticos u otros elementos que puedan afectar al sistema del usuario." },
      { heading: "Enlaces externos", text: "Los enlaces a sitios de terceros se facilitan únicamente como referencia. El titular no controla ni asume responsabilidad por sus contenidos, disponibilidad o políticas." },
      { heading: "Legislación aplicable", text: "Estas condiciones se rigen por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a la normativa aplicable." },
    ],
  },
  ca: {
    pageTitle: "Avís legal — Restaurant Ferran",
    heroTitle: "Avís Legal",
    intro: "En compliment de la normativa vigent, s'informa de les dades identificatives del titular d'aquest lloc web.",
    ownerHeading: "Titularitat del lloc web",
    ownerLabel: "Titular:",
    cifLabel: "CIF:",
    addressLabel: "Domicili:",
    phoneLabel: "Telèfon:",
    emailLabel: "Correu electrònic:",
    sections: [
      { heading: "Condicions d'ús", text: "L'accés i ús d'aquest lloc web atribueix la condició d'usuari i implica l'acceptació d'aquestes condicions. L'usuari es compromet a utilitzar el web, els seus continguts i serveis de conformitat amb la llei, la bona fe i l'ordre públic." },
      { heading: "Propietat intel·lectual i industrial", text: "Els textos, fotografies, imatges, disseny, programari i altres continguts d'aquest web són titularitat de HOSTELERIA JIAJING S.L. o s'utilitzen amb l'autorització corresponent. Queda prohibida la seva reproducció, distribució, comunicació pública o transformació sense autorització prèvia." },
      { heading: "Responsabilitat", text: "El titular no garanteix la inexistència d'errors o omissions en els continguts ni la disponibilitat permanent del lloc. Tampoc es responsabilitza dels danys derivats d'interferències, interrupcions, virus informàtics o altres elements que puguin afectar el sistema de l'usuari." },
      { heading: "Enllaços externs", text: "Els enllaços a llocs de tercers es faciliten únicament com a referència. El titular no controla ni assumeix responsabilitat pels seus continguts, disponibilitat o polítiques." },
      { heading: "Legislació aplicable", text: "Aquestes condicions es regeixen per la legislació espanyola. Per a qualsevol controvèrsia seran competents els jutjats i tribunals que corresponguin conforme a la normativa aplicable." },
    ],
  },
  en: {
    pageTitle: "Legal notice — Restaurante Ferran",
    heroTitle: "Legal Notice",
    intro: "In accordance with applicable regulations, the identifying details of the owner of this website are provided below.",
    ownerHeading: "Website ownership",
    ownerLabel: "Owner:",
    cifLabel: "Tax ID (CIF):",
    addressLabel: "Address:",
    phoneLabel: "Phone:",
    emailLabel: "Email:",
    sections: [
      { heading: "Terms of use", text: "Accessing and using this website grants you the status of user and implies acceptance of these terms. The user undertakes to use the website, its contents and services in accordance with the law, good faith and public order." },
      { heading: "Intellectual and industrial property", text: "The texts, photographs, images, design, software and other content on this website belong to HOSTELERIA JIAJING S.L. or are used with the relevant authorisation. Reproduction, distribution, public communication or transformation without prior authorisation is prohibited." },
      { heading: "Liability", text: "The owner does not guarantee the absence of errors or omissions in the content nor the permanent availability of the site, and accepts no liability for damage resulting from interference, interruptions, computer viruses or other elements that may affect the user's system." },
      { heading: "External links", text: "Links to third-party websites are provided solely for reference. The owner does not control and assumes no responsibility for their content, availability or policies." },
      { heading: "Applicable law", text: "These terms are governed by Spanish law. Any dispute shall be submitted to the competent courts in accordance with applicable regulations." },
    ],
  },
  fr: {
    pageTitle: "Mentions légales — Restaurante Ferran",
    heroTitle: "Mentions Légales",
    intro: "Conformément à la réglementation en vigueur, les informations d'identification du titulaire de ce site web sont précisées ci-dessous.",
    ownerHeading: "Titulaire du site web",
    ownerLabel: "Titulaire :",
    cifLabel: "CIF :",
    addressLabel: "Adresse :",
    phoneLabel: "Téléphone :",
    emailLabel: "E-mail :",
    sections: [
      { heading: "Conditions d'utilisation", text: "L'accès et l'utilisation de ce site web confèrent la qualité d'utilisateur et impliquent l'acceptation des présentes conditions. L'utilisateur s'engage à utiliser le site, ses contenus et ses services conformément à la loi, à la bonne foi et à l'ordre public." },
      { heading: "Propriété intellectuelle et industrielle", text: "Les textes, photographies, images, design, logiciels et autres contenus de ce site appartiennent à HOSTELERIA JIAJING S.L. ou sont utilisés avec l'autorisation correspondante. Toute reproduction, distribution, communication publique ou transformation sans autorisation préalable est interdite." },
      { heading: "Responsabilité", text: "Le titulaire ne garantit pas l'absence d'erreurs ou d'omissions dans les contenus ni la disponibilité permanente du site. Il décline également toute responsabilité en cas de dommages liés à des interférences, interruptions, virus informatiques ou autres éléments pouvant affecter le système de l'utilisateur." },
      { heading: "Liens externes", text: "Les liens vers des sites tiers sont fournis uniquement à titre de référence. Le titulaire ne contrôle ni n'assume aucune responsabilité quant à leurs contenus, disponibilité ou politiques." },
      { heading: "Législation applicable", text: "Les présentes conditions sont régies par la législation espagnole. Pour tout litige, les juridictions compétentes seront celles désignées conformément à la réglementation applicable." },
    ],
  },
};

export const privacyCopy: Record<Lang, PrivacyCopy> = {
  es: {
    pageTitle: "Política de privacidad — Restaurante Ferran",
    heroTitle: "Política de Privacidad",
    intro: "Esta política informa sobre el tratamiento de los datos personales facilitados a través de este sitio web, formularios o correo electrónico.",
    controllerHeading: "Responsable del tratamiento",
    controllerLabel: "Responsable:",
    cifLabel: "CIF:",
    addressLabel: "Domicilio:",
    contactLabel: "Contacto:",
    sections: [
      { heading: "Datos tratados y finalidades", text: "Se tratarán los datos identificativos y de contacto facilitados por el usuario para gestionar consultas, solicitudes y comunicaciones remitidas a través de la web, así como para mantener el contacto e informar sobre productos o servicios cuando proceda." },
      { heading: "Legitimación", text: "La base legal del tratamiento es el consentimiento expreso del interesado, otorgado al enviar una comunicación o marcar la casilla de aceptación correspondiente." },
      { heading: "Conservación", text: "Los datos se conservarán mientras exista una relación comercial o sean necesarios para atender la solicitud. Finalizada la relación, se mantendrán bloqueados durante los plazos máximos exigidos por la normativa aplicable." },
      { heading: "Destinatarios", text: "No se cederán datos personales a terceros salvo obligación legal. No se prevén transferencias internacionales de datos." },
    ],
    rightsHeading: "Derechos de las personas interesadas",
    rightsBeforeEmail: "Puede ejercer los derechos de acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad mediante escrito al domicilio postal indicado o al correo ",
    rightsAfterEmail: ", adjuntando una copia de su DNI o documento identificativo equivalente.",
    securityHeading: "Seguridad y actualización",
    securityText: "El responsable aplica las medidas razonables para proteger los datos personales y podrá actualizar esta política para adaptarla a cambios legales o en los tratamientos realizados.",
  },
  ca: {
    pageTitle: "Política de privacitat — Restaurant Ferran",
    heroTitle: "Política de Privacitat",
    intro: "Aquesta política informa sobre el tractament de les dades personals facilitades a través d'aquest lloc web, formularis o correu electrònic.",
    controllerHeading: "Responsable del tractament",
    controllerLabel: "Responsable:",
    cifLabel: "CIF:",
    addressLabel: "Domicili:",
    contactLabel: "Contacte:",
    sections: [
      { heading: "Dades tractades i finalitats", text: "Es tractaran les dades identificatives i de contacte facilitades per l'usuari per gestionar consultes, sol·licituds i comunicacions remeses a través del web, així com per mantenir el contacte i informar sobre productes o serveis quan escaigui." },
      { heading: "Legitimació", text: "La base legal del tractament és el consentiment exprés de la persona interessada, atorgat en enviar una comunicació o marcar la casella d'acceptació corresponent." },
      { heading: "Conservació", text: "Les dades es conservaran mentre existeixi una relació comercial o siguin necessàries per atendre la sol·licitud. Finalitzada la relació, es mantindran bloquejades durant els terminis màxims exigits per la normativa aplicable." },
      { heading: "Destinataris", text: "No se cediran dades personals a tercers excepte obligació legal. No es preveuen transferències internacionals de dades." },
    ],
    rightsHeading: "Drets de les persones interessades",
    rightsBeforeEmail: "Pot exercir els drets d'accés, rectificació, supressió, limitació del tractament, oposició i portabilitat mitjançant escrit al domicili postal indicat o al correu ",
    rightsAfterEmail: ", adjuntant una còpia del seu DNI o document identificatiu equivalent.",
    securityHeading: "Seguretat i actualització",
    securityText: "El responsable aplica les mesures raonables per protegir les dades personals i podrà actualitzar aquesta política per adaptar-la a canvis legals o en els tractaments realitzats.",
  },
  en: {
    pageTitle: "Privacy policy — Restaurante Ferran",
    heroTitle: "Privacy Policy",
    intro: "This policy explains how personal data provided through this website, forms or email is processed.",
    controllerHeading: "Data controller",
    controllerLabel: "Controller:",
    cifLabel: "Tax ID (CIF):",
    addressLabel: "Address:",
    contactLabel: "Contact:",
    sections: [
      { heading: "Data processed and purposes", text: "Identification and contact data provided by the user will be processed to handle enquiries, requests and communications sent through the website, as well as to stay in touch and provide information about products or services where appropriate." },
      { heading: "Legal basis", text: "The legal basis for processing is the express consent of the data subject, given when submitting a communication or ticking the corresponding acceptance box." },
      { heading: "Retention", text: "Data will be retained for as long as a commercial relationship exists or as needed to respond to the request. Once ended, data will remain blocked for the statutory retention periods required by applicable law." },
      { heading: "Recipients", text: "Personal data will not be disclosed to third parties unless required by law. No international data transfers are planned." },
    ],
    rightsHeading: "Data subject rights",
    rightsBeforeEmail: "You may exercise your rights of access, rectification, erasure, restriction of processing, objection and data portability by writing to the postal address above or by emailing ",
    rightsAfterEmail: ", enclosing a copy of your ID card or equivalent identification document.",
    securityHeading: "Security and updates",
    securityText: "The controller applies reasonable measures to protect personal data and may update this policy to reflect legal changes or updates to processing activities.",
  },
  fr: {
    pageTitle: "Politique de confidentialité — Restaurante Ferran",
    heroTitle: "Politique de Confidentialité",
    intro: "La présente politique informe sur le traitement des données personnelles fournies via ce site web, ses formulaires ou par e-mail.",
    controllerHeading: "Responsable du traitement",
    controllerLabel: "Responsable :",
    cifLabel: "CIF :",
    addressLabel: "Adresse :",
    contactLabel: "Contact :",
    sections: [
      { heading: "Données traitées et finalités", text: "Les données d'identification et de contact fournies par l'utilisateur seront traitées pour gérer les demandes, requêtes et communications envoyées via le site, ainsi que pour maintenir le contact et informer sur les produits ou services lorsque cela s'applique." },
      { heading: "Base juridique", text: "La base légale du traitement est le consentement exprès de la personne concernée, donné lors de l'envoi d'une communication ou en cochant la case d'acceptation correspondante." },
      { heading: "Conservation", text: "Les données seront conservées tant qu'une relation commerciale existera ou qu'elles seront nécessaires pour traiter la demande. Une fois la relation terminée, elles resteront bloquées pendant les délais légaux maximaux requis par la réglementation applicable." },
      { heading: "Destinataires", text: "Aucune donnée personnelle ne sera cédée à des tiers sauf obligation légale. Aucun transfert international de données n'est prévu." },
    ],
    rightsHeading: "Droits des personnes concernées",
    rightsBeforeEmail: "Vous pouvez exercer vos droits d'accès, de rectification, d'effacement, de limitation du traitement, d'opposition et de portabilité par écrit à l'adresse postale indiquée ou par e-mail à ",
    rightsAfterEmail: ", en joignant une copie de votre pièce d'identité ou d'un document équivalent.",
    securityHeading: "Sécurité et mise à jour",
    securityText: "Le responsable applique les mesures raisonnables pour protéger les données personnelles et pourra mettre à jour cette politique afin de l'adapter aux évolutions légales ou aux traitements effectués.",
  },
};

export const cookiesCopy: Record<Lang, CookiesCopy> = {
  es: {
    pageTitle: "Política de cookies — Restaurante Ferran",
    heroTitle: "Política de Cookies",
    intro: "Este sitio web utiliza cookies y tecnologías similares para almacenar y recuperar información sobre la navegación, facilitar su funcionamiento y analizar su uso.",
    controllerHeading: "Responsable",
    controllerBefore: "La política de cookies vigente identifica como responsable a ",
    controllerAfter: ", con domicilio en Calle Ferran, 24-26, 08002 Barcelona.",
    whatHeading: "¿Qué son las cookies?",
    whatText: "Las cookies son pequeños archivos que se descargan en el dispositivo al visitar una web. Permiten recordar información sobre los hábitos de navegación y reconocer al usuario durante su visita o en accesos posteriores.",
    usedHeading: "Cookies utilizadas",
    tableType: "Tipo",
    tablePurpose: "Finalidad",
    types: [
      ["Técnicas y funcionales", "Son necesarias para el funcionamiento del sitio y para prestar los servicios solicitados."],
      ["Analíticas", "Permiten medir y analizar el comportamiento de navegación para introducir mejoras."],
      ["Publicitarias", "Ayudan a gestionar los espacios publicitarios según criterios como el contenido o la frecuencia."],
      ["Publicidad comportamental", "Recogen preferencias de navegación para mostrar publicidad personalizada o realizar acciones de retargeting."],
      ["Sociales", "Son establecidas por plataformas sociales para permitir compartir contenidos o interactuar con sus servicios."],
      ["De afiliados", "Permiten realizar el seguimiento de visitas procedentes de sitios con los que existe un acuerdo de afiliación."],
      ["De seguridad", "Almacenan información cifrada para proteger la web y evitar ataques maliciosos."],
    ],
    sections: [
      { heading: "Cookies propias y de terceros", text: "Las cookies propias son gestionadas directamente por el editor del sitio. Las cookies de terceros son enviadas y gestionadas por entidades externas, por lo que su funcionamiento queda sujeto a las políticas de esos proveedores." },
      { heading: "Duración", text: "Las cookies de sesión se eliminan al cerrar el navegador. Las persistentes permanecen durante un plazo determinado, que puede variar desde unos minutos hasta varios años." },
      { heading: "Legitimación y consentimiento", text: "La base legal para el uso de cookies no necesarias es el consentimiento del usuario, conforme al artículo 6.1 del Reglamento General de Protección de Datos. Las cookies estrictamente necesarias se emplean para permitir el funcionamiento de la web." },
      { heading: "Cómo gestionar las cookies", text: "El usuario puede permitir, bloquear o eliminar las cookies desde la configuración de su navegador. La desactivación de determinadas cookies puede afectar al funcionamiento correcto de algunas partes del sitio." },
    ],
  },
  ca: {
    pageTitle: "Política de cookies — Restaurant Ferran",
    heroTitle: "Política de Cookies",
    intro: "Aquest lloc web utilitza cookies i tecnologies similars per emmagatzemar i recuperar informació sobre la navegació, facilitar-ne el funcionament i analitzar-ne l'ús.",
    controllerHeading: "Responsable",
    controllerBefore: "La política de cookies vigent identifica com a responsable ",
    controllerAfter: ", amb domicili a Carrer Ferran, 24-26, 08002 Barcelona.",
    whatHeading: "Què són les cookies?",
    whatText: "Les cookies són petits arxius que es descarreguen al dispositiu en visitar un web. Permeten recordar informació sobre els hàbits de navegació i reconèixer l'usuari durant la seva visita o en accessos posteriors.",
    usedHeading: "Cookies utilitzades",
    tableType: "Tipus",
    tablePurpose: "Finalitat",
    types: [
      ["Tècniques i funcionals", "Són necessàries per al funcionament del lloc i per prestar els serveis sol·licitats."],
      ["Analítiques", "Permeten mesurar i analitzar el comportament de navegació per introduir millores."],
      ["Publicitàries", "Ajuden a gestionar els espais publicitaris segons criteris com el contingut o la freqüència."],
      ["Publicitat comportamental", "Recullen preferències de navegació per mostrar publicitat personalitzada o fer accions de retargeting."],
      ["Socials", "Són establertes per plataformes socials per permetre compartir continguts o interactuar amb els seus serveis."],
      ["D'afiliats", "Permeten fer el seguiment de visites procedents de llocs amb els quals existeix un acord d'afiliació."],
      ["De seguretat", "Emmagatzemen informació xifrada per protegir el web i evitar atacs maliciosos."],
    ],
    sections: [
      { heading: "Cookies pròpies i de tercers", text: "Les cookies pròpies són gestionades directament per l'editor del lloc. Les cookies de tercers són enviades i gestionades per entitats externes, per la qual cosa el seu funcionament queda subjecte a les polítiques d'aquests proveïdors." },
      { heading: "Durada", text: "Les cookies de sessió s'eliminen en tancar el navegador. Les persistents romanen durant un termini determinat, que pot variar des d'uns minuts fins a diversos anys." },
      { heading: "Legitimació i consentiment", text: "La base legal per a l'ús de cookies no necessàries és el consentiment de l'usuari, conforme a l'article 6.1 del Reglament General de Protecció de Dades. Les cookies estrictament necessàries s'empren per permetre el funcionament del web." },
      { heading: "Com gestionar les cookies", text: "L'usuari pot permetre, bloquejar o eliminar les cookies des de la configuració del seu navegador. La desactivació de determinades cookies pot afectar el funcionament correcte d'algunes parts del lloc." },
    ],
  },
  en: {
    pageTitle: "Cookie policy — Restaurante Ferran",
    heroTitle: "Cookie Policy",
    intro: "This website uses cookies and similar technologies to store and retrieve browsing information, ensure proper operation and analyse site usage.",
    controllerHeading: "Controller",
    controllerBefore: "The current cookie policy identifies ",
    controllerAfter: ", located at Calle Ferran, 24-26, 08002 Barcelona, as the controller.",
    whatHeading: "What are cookies?",
    whatText: "Cookies are small files downloaded to your device when you visit a website. They allow the site to remember browsing preferences and recognise the user during a visit or on subsequent visits.",
    usedHeading: "Cookies used",
    tableType: "Type",
    tablePurpose: "Purpose",
    types: [
      ["Technical & functional", "Necessary for the website to operate and to provide the services requested."],
      ["Analytics", "Measure and analyse browsing behaviour in order to introduce improvements."],
      ["Advertising", "Help manage advertising spaces based on criteria such as content or frequency."],
      ["Behavioural advertising", "Collect browsing preferences to display personalised advertising or perform retargeting."],
      ["Social", "Set by social media platforms to allow content sharing or interaction with their services."],
      ["Affiliate", "Track visits coming from websites with which there is an affiliate agreement."],
      ["Security", "Store encrypted information to protect the website and prevent malicious attacks."],
    ],
    sections: [
      { heading: "First-party and third-party cookies", text: "First-party cookies are managed directly by the site publisher. Third-party cookies are sent and managed by external entities and are subject to those providers' own policies." },
      { heading: "Duration", text: "Session cookies are deleted when you close your browser. Persistent cookies remain for a set period, ranging from a few minutes to several years." },
      { heading: "Legal basis and consent", text: "The legal basis for non-essential cookies is user consent under Article 6.1 of the General Data Protection Regulation. Strictly necessary cookies are used to allow the website to function." },
      { heading: "How to manage cookies", text: "You can allow, block or delete cookies through your browser settings. Disabling certain cookies may affect the proper functioning of parts of the website." },
    ],
  },
  fr: {
    pageTitle: "Politique de cookies — Restaurante Ferran",
    heroTitle: "Politique de Cookies",
    intro: "Ce site web utilise des cookies et des technologies similaires pour stocker et récupérer des informations de navigation, faciliter son fonctionnement et analyser son utilisation.",
    controllerHeading: "Responsable",
    controllerBefore: "La politique de cookies en vigueur identifie comme responsable ",
    controllerAfter: ", domiciliée à Calle Ferran, 24-26, 08002 Barcelone.",
    whatHeading: "Qu'est-ce qu'un cookie ?",
    whatText: "Les cookies sont de petits fichiers téléchargés sur votre appareil lorsque vous visitez un site web. Ils permettent de mémoriser des informations sur vos habitudes de navigation et de reconnaître l'utilisateur lors de sa visite ou lors d'accès ultérieurs.",
    usedHeading: "Cookies utilisés",
    tableType: "Type",
    tablePurpose: "Finalité",
    types: [
      ["Techniques et fonctionnels", "Nécessaires au fonctionnement du site et à la fourniture des services demandés."],
      ["Analytiques", "Permettent de mesurer et d'analyser le comportement de navigation afin d'apporter des améliorations."],
      ["Publicitaires", "Aident à gérer les espaces publicitaires selon des critères tels que le contenu ou la fréquence."],
      ["Publicité comportementale", "Recueillent les préférences de navigation afin d'afficher des publicités personnalisées ou de réaliser du reciblage."],
      ["Sociaux", "Déposés par des plateformes sociales pour permettre le partage de contenus ou l'interaction avec leurs services."],
      ["D'affiliation", "Permettent de suivre les visites provenant de sites avec lesquels existe un accord d'affiliation."],
      ["De sécurité", "Stockent des informations chiffrées pour protéger le site et prévenir les attaques malveillantes."],
    ],
    sections: [
      { heading: "Cookies internes et tiers", text: "Les cookies internes sont gérés directement par l'éditeur du site. Les cookies tiers sont envoyés et gérés par des entités externes et restent soumis aux politiques de ces fournisseurs." },
      { heading: "Durée", text: "Les cookies de session sont supprimés à la fermeture du navigateur. Les cookies persistants restent stockés pendant une durée déterminée pouvant aller de quelques minutes à plusieurs années." },
      { heading: "Base juridique et consentement", text: "La base légale pour l'utilisation des cookies non essentiels est le consentement de l'utilisateur, conformément à l'article 6.1 du Règlement général sur la protection des données. Les cookies strictement nécessaires permettent le fonctionnement du site." },
      { heading: "Comment gérer les cookies", text: "L'utilisateur peut autoriser, bloquer ou supprimer les cookies depuis les paramètres de son navigateur. La désactivation de certains cookies peut affecter le bon fonctionnement de certaines parties du site." },
    ],
  },
};