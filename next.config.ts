import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera o site como HTML/CSS/JS estatico na pasta `out/`,
  // que pode ser publicado em qualquer hospedagem.
  output: "export",
  // Sem servidor Next, a otimizacao de imagem sob demanda nao roda.
  images: { unoptimized: true },
  // Cada rota vira uma pasta com index.html, o que evita 404 em
  // hospedagens que nao reescrevem URLs sem extensao.
  trailingSlash: true,
};

export default nextConfig;
