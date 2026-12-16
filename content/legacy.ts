type RelatedLink = { label: string; href: string };
type Section = { title: string; text: string };

type LegacyPage = {
  title: string;
  description: string;
  sheet?: boolean;
  photo?: { file: string; alt: string };
  sections?: Section[];
  downloads?: RelatedLink[];
  links?: RelatedLink[];
};

const abrasives = "/produtos/abrasivos";
const carbon = `${abrasives}/granalha-aco-alto-carbono`;
const oxide = `${abrasives}/oxido-aluminio`;
const turbine = "/produtos/equipamentos/jateamento-turbinado";
const compressed = "/produtos/equipamentos/jateamento-ar-comprimido";

export const legacyDocumentDirectory = "/documentos/legado";

const sphericalSheet = {
  label: "Ficha técnica da granalha esférica em PDF",
  href: `${legacyDocumentDirectory}/ficha-original-granalha-esferica.pdf`,
};
const angularSheet = {
  label: "Ficha técnica da granalha angular em PDF",
  href: `${legacyDocumentDirectory}/ficha-original-granalha-angular.pdf`,
};

function catalog(title: string, description: string, href: string, links: RelatedLink[] = []): LegacyPage {
  return { title, description, sheet: true, links: [{ label: "Ver detalhes do produto", href }, ...links] };
}

function oxideSheet(variant: string): LegacyPage {
  return catalog(
    `Óxido de alumínio TEC ALO ${variant}`,
    `Consulte o catálogo da variante TEC ALO ${variant} para jateamento e preparação de superfícies.`,
    oxide,
  );
}

const legacyPages: Record<string, LegacyPage> = {
  "catalogo-aco-carbono-fundido-angular": {
    title: "Ficha técnica da granalha de aço carbono angular",
    description: "Consulte a ficha da granalha angular TECGRIT, com informações para seleção do abrasivo.",
    downloads: [angularSheet],
    links: [{ label: "Conhecer a granalha TECGRIT", href: `${carbon}/tecgrit` }],
  },
  "catalogo-aco-carbono-fundido-esferica": {
    ...catalog(
      "Ficha técnica da granalha de aço carbono esférica",
      "Consulte as especificações da granalha esférica TECSHOT para jateamento industrial.",
      `${carbon}/tecshot`,
    ),
    downloads: [sphericalSheet],
  },
  "catalogo-aco-inox-cr": catalog(
    "Ficha técnica da granalha de aço inox TECINOX Cr",
    "Consulte as especificações da granalha esférica TECINOX Cr para limpeza, rebarbação, endurecimento e decapagem.",
    "/granalha-aco-inox",
  ),
  "catalogo-aco-inox-crni": catalog(
    "Ficha técnica da granalha de aço inox TECINOX CrNi",
    "Consulte as especificações da granalha esférica TECINOX CrNi para limpeza, rebarbação, endurecimento e decapagem.",
    "/granalha-aco-inox",
  ),
  "catalogo-arame-carbono-carbon": catalog(
    "Ficha técnica da granalha de arame de aço carbono",
    "Consulte as especificações da granalha Carbon Steel Cut Wire para jateamento e shot peening.",
    "/granalha-arame-carbono",
  ),
  "catalogo-arame-inox-stainles": catalog(
    "Ficha da granalha de arame de aço inox",
    "Consulte o catálogo da granalha Stainless Steel Cut Wire e suas aplicações no jateamento.",
    "/granalha-arame-aco-inox",
    [{ label: "Ver a outra versão da ficha técnica", href: "/catalogo-arame-stainles" }],
  ),
  "catalogo-arame-stainles": catalog(
    "Ficha técnica da granalha de arame de aço inox",
    "Consulte as especificações da granalha de arame de aço inox Stainless Steel Cut Wire.",
    "/granalha-arame-aco-inox",
    [{ label: "Ver a outra versão da ficha técnica", href: "/catalogo-arame-inox-stainles" }],
  ),
  "catalogo-cabine-jato": catalog(
    "Catálogo da cabine de jato",
    "Consulte o catálogo das cabines de jateamento por ar comprimido da Tecjato.",
    `${compressed}/cabine-de-jato`,
  ),
  "catalogo-gabinete-pressao": catalog(
    "Catálogo do gabinete de jateamento por pressão",
    "Consulte o catálogo dos gabinetes de jateamento por pressão da linha GPT.",
    `${compressed}/gabinetes/gabinete-pressao`,
  ),
  "catalogo-gancheira-de-porta": catalog(
    "Catálogo da gancheira de porta",
    "Consulte o catálogo de máquinas de jateamento turbinado com gancheira da linha MGT.",
    `${turbine}/gancheiras`,
  ),
  "catalogo-mesa-rotativa": catalog(
    "Catálogo da máquina de jateamento com mesa rotativa",
    "Consulte o catálogo de mesas rotativas para jateamento turbinado da Tecjato.",
    `${turbine}/mesa-rotativa`,
  ),
  "catalogo-microsfera-vidro": catalog(
    "Catálogo de microesfera de vidro",
    "Consulte a ficha da microesfera de vidro para jateamento e preparação de superfícies.",
    `${abrasives}/micro-esfera-vidro`,
  ),
  "catalogo-succao": catalog(
    "Catálogo do gabinete de jateamento por sucção",
    "Consulte o catálogo dos gabinetes de jateamento por sucção da linha GST.",
    `${compressed}/gabinetes/gabinete-succao`,
  ),
  "catalogo-tanque-jato": catalog(
    "Catálogo do tanque de jato",
    "Consulte o catálogo dos tanques de jateamento da linha TJT.",
    `${compressed}/tanque-de-jato`,
  ),
  f: {
    title: "Fichas técnicas e de segurança da granalha de aço",
    description: "Acesse as fichas das granalhas de aço esférica e angular e a Ficha com Dados de Segurança (FDS).",
    downloads: [
      sphericalSheet,
      { label: "Ficha com Dados de Segurança (FDS) em PDF", href: "/documentos/seguranca/granalha-aco-alto-carbono.pdf" },
      angularSheet,
    ],
    links: [{ label: "Ver granalha de aço de alto carbono", href: carbon }],
  },
  fundicao: {
    title: "Fundição Tecjato",
    description: "Fabricação de peças fundidas sob especificação, com controle de qualidade e operações de acabamento e usinagem.",
    photo: { file: "fundicao.webp", alt: "Instalação industrial da Tecjato" },
    sections: [
      { title: "Processos de fabricação", text: "Projetos personalizados, elaboração e manutenção de ferramentais, moldagem por cura a frio e Cold Box, fusão em fornos de indução, tratamentos térmicos e de superfície, acabamento, usinagem e montagem." },
      { title: "Ligas", text: "Ferros fundidos resistentes à abrasão, ao desgaste e ao calor, aços carbono de baixa e alta liga, aços inoxidáveis e aços manganês." },
      { title: "Controle de qualidade", text: "Materiais acompanhados conforme normas técnicas, com espectrometria de emissão óptica e ensaios mecânicos de acompanhamento e aprovação." },
    ],
    links: [{ label: "Conhecer a Tecjato", href: "/quem-somos" }],
  },
  "granalha-aco-inox": {
    title: "Granalha de aço inox",
    description: "Granalha de aço inox esférica TECINOX, disponível nas versões Cr e CrNi, para limpeza, rebarbação, endurecimento e decapagem.",
    photo: { file: "granalha-aco-inox-2.webp", alt: "Granalha de aço inox TECINOX Cr" },
    links: [
      { label: "Ver ficha TECINOX Cr", href: "/catalogo-aco-inox-cr" },
      { label: "Ver ficha TECINOX CrNi", href: "/catalogo-aco-inox-crni" },
    ],
  },
  "granalha-arame-aco-inox": {
    title: "Granalha de arame de aço inox",
    description: "A granalha de arame de aço inox Stainless Steel Cut Wire é indicada para limpeza, rebarbação, endurecimento e decapagem.",
    photo: { file: "granalha-arame-aco-inox.webp", alt: "Granalha de arame de aço inox" },
    links: [
      { label: "Ver ficha da granalha de arame de aço inox", href: "/catalogo-arame-inox-stainles" },
      { label: "Ver ficha Stainless Steel Cut Wire", href: "/catalogo-arame-stainles" },
    ],
  },
  "granalha-arame-carbono": {
    title: "Granalha de arame de aço carbono",
    description: "A granalha de arame de aço carbono Carbon Steel Cut Wire é indicada para limpeza, rebarbação, shot peening, endurecimento e decapagem.",
    photo: { file: "granalha-arame-carbono.webp", alt: "Granalha de arame de aço carbono" },
    links: [
      { label: "Ver ficha Carbon Steel Cut Wire", href: "/catalogo-arame-carbono-carbon" },
      { label: "Ver também a granalha de arame de aço inox", href: "/granalha-arame-aco-inox" },
    ],
  },
  "oxido-aluminio-tec-alo-br": oxideSheet("BR – 1ª linha"),
  "oxido-de-aluminio-tec-alo-br2": oxideSheet("BR – 2ª linha"),
  "oxido-de-aluminio-tec-alo-n": oxideSheet("N"),
  "oxido-de-aluminio-tec-alo-rn": oxideSheet("RN"),
  "oxido-de-aluminio-tec-alo-rn2": oxideSheet("RN2"),
};

export const legacySlugs = Object.keys(legacyPages);

export function getLegacyPage(slug: string) {
  return Object.prototype.hasOwnProperty.call(legacyPages, slug) ? legacyPages[slug] : undefined;
}
