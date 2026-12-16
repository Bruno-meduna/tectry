const equipment = "/produtos/equipamentos";
const turbine = `${equipment}/jateamento-turbinado`;
const compressed = `${equipment}/jateamento-ar-comprimido`;
const abrasives = "/produtos/abrasivos";
const carbon = `${abrasives}/granalha-aco-alto-carbono`;

const legacyPaths = {
  "/equipamentos": equipment,
  "/ar-comprimido": compressed,
  "/turbinados": turbine,
  "/gancheiras": `${turbine}/gancheiras`,
  "/mesa-rotativa": `${turbine}/mesa-rotativa`,
  "/maquinas-esteira-horizontal": `${turbine}/esteira-horizontal`,
  "/esteira-tamboreada": `${turbine}/esteira-tamboreadora`,
  "/shoot-peening": `${turbine}/shot-peening`,
  "/monoivas-de-linha-continua": `${turbine}/monovias`,
  "/jateamento-botijoes": `${turbine}/jateamento-botijoes-gas`,
  "/decapagem-tubos-barras": `${turbine}/decapagem-tubos-barras`,
  "/pintura": "/produtos/pintura",
  "/pecas-de-reposicao": "/produtos/reposicao",
  "/servicos": "/produtos/assistencia",
  "/abrasivos": abrasives,
  "/granalha-aco-carbono-fundido": carbon,
  "/microsfera-de-vidro": `${abrasives}/micro-esfera-vidro`,
  "/oxido-de-aluminio": `${abrasives}/oxido-aluminio`,
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return Object.entries(legacyPaths).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
