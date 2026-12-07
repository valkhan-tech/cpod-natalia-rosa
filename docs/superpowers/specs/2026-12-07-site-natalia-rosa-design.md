# Site Natalia Rosa — Design

## Intenção
Site institucional da Natalia Rosa (arquitetura & interiores), muito parecido em estrutura/ritmo com a landing
https://marinacarvalho.com/arquitetura-residencial-em-sao-paulo/, seguindo a identidade visual do PDF
`20213004_nataliarosa_proposta-idv.pdf`. Cliente: "todas as informações na página inicial e somente uma pasta adicional de projetos prontos".

## Objetivos
- Home única com todas as seções; pasta `projetos/` com listagem + página por projeto.
- Seletor de tema flutuante com as 3 propostas de logo (PDF pág. 34, 35, 36) para o cliente decidir.
- HTML/CSS/JS puro, sem build.

## Não-objetivos
Blog, CMS, backend, SEO avançado. Textos/depoimentos da Marina Carvalho NÃO são copiados (só estrutura).

## Abordagens
- **Escolhida:** um site, temas via CSS custom properties + `data-theme` no `<html>`, persistido em `localStorage`.
- Descartada: 3 sites separados (triplica manutenção, sem comparação ao vivo).

## Decisões
- Logos: SVG extraídos vetorialmente do PDF (págs. 34–36: horizontal, vertical, símbolo).
- Temas: 1 Terracota (#A3553E / fundo #F7D1B9 / destaque #567671), 2 Pêssego (#F7D1B9 + #A3553E, destaque #CD7C5C), 3 Verde (#567671 / #D5DCD7, destaque #D39887).
- Tipografia: Source Sans 3 (Google Fonts).
- Elementos de apoio: formas orgânicas em SVG, preenchidas ou contorno.
- Home: hero 2 fotos → funcionalidade + depoimento → serviços (Consultoria Online, Projeto & Orçamento, Gerenciamento de Obra, Decoração) → projetos entregues + contadores → processo → quem conduz → depoimentos → CTA → onde atendemos → rodapé.
- Formulário: modal 5 etapas, envia montando mensagem no WhatsApp (`WHATSAPP_NUMBER` em constante).
- Conteúdo provisório no tom da marca; fotos Unsplash marcadas `<!-- TROCAR -->`.
- Projetos: `projetos/index.html` (grade) + 4 páginas-exemplo com galeria e lightbox.

## Deixado ao construtor
Copy exata, escolha das fotos, detalhes de animação.
