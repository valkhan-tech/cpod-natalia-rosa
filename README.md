# Site Natalia Rosa — arquitetura & interiores

Site estático em HTML, CSS e JavaScript puro, sem build e sem dependências. Para ver, abra `index.html` no navegador. Para publicar, suba a pasta inteira para qualquer hospedagem estática.

```
index.html                  página inicial (todas as seções)
projetos/index.html         lista de projetos prontos
projetos/<projeto>.html     uma página por projeto, com galeria e lightbox
assets/css/style.css        estilos e os 3 temas
assets/js/main.js           tema, menu, animações, formulário e lightbox
assets/js/logos.js          os 9 logos em SVG (extraídos do PDF de identidade)
assets/img/logos/           os mesmos logos em arquivos .svg
assets/img/fotos/           fotos da home
assets/img/projetos/<nome>/ fotos de cada projeto (01.jpg, 02.jpg…)
```

## Propostas de logo (seletor flutuante)

O seletor no canto inferior esquerdo alterna entre as 3 propostas do PDF:

| Tema | Logo do PDF |
|---|---|
| 1 · Terracota | pág. 34 |
| 2 · Pêssego | pág. 35 |
| 3 · Verde | pág. 36 |

A escolha fica salva no navegador. Para mandar ao cliente um link já com uma proposta aberta, acrescente `?tema=1`, `?tema=2` ou `?tema=3` ao endereço.

**Quando o cliente decidir:**
1. Troque `data-theme="1"` no `<html>` de todas as páginas pelo número escolhido.
2. Apague o bloco `<aside class="theme-switcher">` de todas as páginas.

## O que trocar (procure por `TROCAR` no código)

- [ ] `WHATSAPP_NUMBER` em `assets/js/main.js` (só dígitos, com 55 + DDD)
- [ ] E-mail, Instagram e endereço no rodapé (o mesmo rodapé se repete em todas as páginas)
- [ ] Textos provisórios: hero, bio da Natalia, depoimentos, números (anos, projetos, obras), bairros atendidos
- [ ] Fotos: substitua os arquivos em `assets/img/` mantendo os mesmos nomes. As fotos atuais são provisórias, do Unsplash.
- [ ] Foto da Natalia: `assets/img/fotos/natalia.jpg`
- [ ] Projetos: dados (área, ano, serviço, descrição) em cada `projetos/*.html`

**Para adicionar um projeto:**
1. Copie uma página em `projetos/` e troque o texto e as fotos.
2. Crie a pasta de fotos em `assets/img/projetos/<nome>/`.
3. Copie um card em `projetos/index.html`. Se quiser o projeto também na home, copie um card na seção `#projetos` de `index.html`.

## Formulário de orçamento

O modal tem 5 etapas: imóvel, serviço, metragem e bairro, momento e prazo, contato. Ao enviar, ele abre o WhatsApp com todas as respostas já escritas. Não precisa de servidor.

## Identidade

- Cores: `#A3553E` `#CD7C5C` `#D39887` `#F7D1B9` `#567671` `#D5DCD7`
- Fonte: Source Sans 3, via Google Fonts
- Formas orgânicas usadas como elementos de apoio, como pede o manual
