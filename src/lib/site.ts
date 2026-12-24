export const SITE_DOMAIN = "QueTallaDeAnillo.com";
export const SITE_NAME = "Qué Talla de Anillo";
export const SITE_URL = "https://quetalladeanillo.com";
export const SITE_TAGLINE =
  "Calculadora de Talla de Anillo en mm, Equivalencias Internacionales y Comparativas en Amazon";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-24";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "medidores-ajustadores-talla",
    name: "Medidores, Ajustadores y Herramientas de Talla",
    shortName: "Medidores y Ajustadores",
    icon: "📏",
    badge: "Anilleros · Mandriles · Reductores Espiral · Calibres · Lupas 30X",
    accent: "#C87D4B",
    description:
      "Anilleros metálicos ES/EU/US, palos medidores graduados, cintas Multisizer, reductores invisibles de silicona, calibres digitales Mitutoyo, lupas 30X/60X y testers de gemas en Amazon.",
    seoTitle: "Medidores de Talla de Anillos, Ajustadores y Herramientas de Joyería",
    seoDescription:
      "Compara anilleros metálicos, mandriles graduados, reductores invisibles Eiito, calibres digitales Mitutoyo, lupas Jarlink y comprobadores de diamantes y moissanita.",
  },
  {
    id: "anillos-inteligentes",
    name: "Anillos Inteligentes y Kits de Tallaje",
    shortName: "Anillos Inteligentes",
    icon: "💍",
    badge: "Oura Ring 4 · Galaxy Ring · Ultrahuman Air · RingConn Gen 2 · Amazfit",
    accent: "#7A5438",
    description:
      "Análisis técnicos de smart rings biométricos y NFC disponibles en Amazon: precisión de sueño, VFC, autonomía sin suscripción y guías de sus Sizing Kits oficiales.",
    seoTitle: "Anillos Inteligentes (Smart Rings): Oura, Galaxy Ring, Ultrahuman y RingConn",
    seoDescription:
      "Comparativas reales entre Oura Ring 4, Samsung Galaxy Ring, Ultrahuman Ring Air, RingConn Gen 2, Amazfit Helio Ring y anillos NFC con pruebas de tallaje.",
  },
  {
    id: "anillos-tungsteno-acero-hombre",
    name: "Anillos de Tungsteno, Acero 316L, Titanio y Silicona",
    shortName: "Tungsteno, Acero y Silicona",
    icon: "🛡️",
    badge: "King Will · Nuncad · Lotus Style · Viceroy · Enso · Groove Life",
    accent: "#593A28",
    description:
      "Anillos masculinos y unisex resistentes a arañazos: carburo de tungsteno, titanio hipoalergénico, acero quirúrgico 316L, sellos y anillos deportivos de silicona transpirable.",
    seoTitle: "Anillos de Carburo de Tungsteno, Acero 316L, Titanio y Silicona Deportiva",
    seoDescription:
      "Analizamos King Will, Nuncad, Lotus Style, Viceroy, Fossil, Tommy Hilfiger, Enso Rings, Groove Life, QALO y ThunderFit para uso diario y gimnasio.",
  },
  {
    id: "anillos-plata-firmas-mujer",
    name: "Anillos de Plata 925, Cristal y Firmas de Moda",
    shortName: "Plata 925 y Firmas",
    icon: "✨",
    badge: "Pandora · Tous · Swarovski · PDPAOLA · Singularu · Agatha · Majorica",
    accent: "#B86B35",
    description:
      "Comparativas de anillos de plata de primera ley 925, baño de oro 18k vermeil, cristal tallado, anillos apilables, ajustables y midi de las firmas más buscadas en Amazon.",
    seoTitle: "Anillos de Plata de Ley 925, Pandora, Swarovski, Tous y PDPAOLA",
    seoDescription:
      "Guías de compra y tallaje de anillos Pandora, Tous, Swarovski, PDPAOLA, Singularu, Agatha Paris, Thomas Sabo y Majorica en Amazon España y USA/Latam.",
  },
  {
    id: "anillos-oro-moissanita-compromiso",
    name: "Anillos de Oro 18k/9k, Moissanita GRA y Compromiso",
    shortName: "Oro, Moissanita y Bodas",
    icon: "💎",
    badge: "Argyor · Alda Joyeros · Imolove · AnuClub · MOOSEA · Alianzas Boda",
    accent: "#C99432",
    description:
      "Alianzas matrimoniales de oro 18k y 9k de contraste oficial, solitarios de moissanita D Color VVS1 con certificado GRA, medias alianzas eternity y anillos de promesa.",
    seoTitle: "Anillos de Oro 18k/9k, Compromiso, Moissanita GRA y Alianzas de Boda",
    seoDescription:
      "Compara alianzas Argyor y Alda Joyeros junto a solitarios y medias alianzas de moissanita Imolove, AnuClub y MOOSEA con análisis de engastes y brillo.",
  },
  {
    id: "joyeros-cajas-organizadores",
    name: "Joyeros Organizadores, Bandejas y Estuches de Viaje",
    shortName: "Joyeros y Cajas",
    icon: "🧰",
    badge: "Songmics · Stackers · Vlando · Umbra · Benevolence LA · Bagsmart",
    accent: "#9E5329",
    description:
      "Cajas joyero multinivel con ranuras para anillos, bandejas modulares apilables, armarios joyero con espejo LED, estuches portátiles de viaje y cajas luminosas para pedida.",
    seoTitle: "Joyeros Organizadores, Bandejas para Anillos y Estuches de Viaje",
    seoDescription:
      "Analizamos Songmics, Stackers, Vlando, Umbra, Benevolence LA, Bagsmart y Mele & Co. para guardar tus anillos sin arañazos ni oxidación.",
  },
  {
    id: "limpieza-cuidado-joyas",
    name: "Limpiadores Ultrasónicos, Líquidos y Pulido de Joyas",
    shortName: "Limpieza de Joyas",
    icon: "🫧",
    badge: "Magnasonic · GT Sonic · Hagerty · Connoisseurs · Cape Cod · Town Talk",
    accent: "#6B4E3D",
    description:
      "Equipos ultrasónicos de 42–48 kHz, baños químicos para plata 925 y oro, lápices limpiadores de diamantes y gamuzas profesionales para mantener intacto el brillo de tus anillos.",
    seoTitle: "Limpiadores Ultrasónicos, Líquidos Hagerty/Connoisseurs y Gamuzas para Joyas",
    seoDescription:
      "Compara Magnasonic MGUC500, GT Sonic VGT-800, Hagerty Silver & Jewel Clean, Connoisseurs Diamond Dazzle Stik, Cape Cod y paños Sunshine.",
  },
  {
    id: "guia-tallas-materiales-tendencias",
    name: "Guías de Tallas, Equivalencias, Metales y Tendencias",
    shortName: "Guías y Equivalencias",
    icon: "📐",
    badge: "ES ↔ US/MX ↔ ISO · Oro 18k vs 9k · Cortes 2026 · Alergias · Cuidado",
    accent: "#A6633C",
    description:
      "Guías educativas basadas en búsquedas reales: equivalencias entre países, métodos caseros de medición, metalurgia, contrastes oficiales, protocolo de boda y tendencias de joyería.",
    seoTitle: "Guías de Tallas de Anillos, Equivalencias Internacionales, Metales y Cuidado",
    seoDescription:
      "Aprende a medir tu dedo sin errores, convertir tallas España/México/EE. UU./Europa, distinguir oro 18k de 9k y moissanita de diamante, y cuidar tus joyas.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
