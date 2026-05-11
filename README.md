# AMURE — Loja Feminina

Moda feminina minimalista. Peças atemporais para a mulher contemporânea.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/licença-MIT-green?style=flat-square)

---

## Sobre

A AMURE é um projeto de e-commerce de moda feminina minimalista, feito com HTML, CSS e JavaScript puros — sem frameworks, sem dependências. O foco foi no design e na experiência do usuário.

**O que tem:**

- Carrinho de compras com persistência via `localStorage`
- Overlay de busca animado
- Menu mobile responsivo
- Filtros de categoria (Blusas, Calças, Vestidos, Casacos)
- Lista de favoritos por produto
- Seleção de tamanhos
- Toast de feedback ao usuário
- Formulário de newsletter com validação
- Animações de scroll reveal com `IntersectionObserver`
- Faixa de marquee animada

---

## Como rodar

É um projeto estático, então basta abrir o `index.html` no navegador.

**Opção 1 — direto no navegador:**

```bash
git clone https://github.com/seu-usuario/loja-feminina.git
cd loja-feminina

start index.html     # Windows
open index.html      # macOS
xdg-open index.html  # Linux
```

**Opção 2 — Live Server (VS Code):**

Clique com o botão direito em `index.html` e selecione "Open with Live Server".

**Opção 3 — servidor Python:**

```bash
python -m http.server 8000
# acesse http://localhost:8000
```

---

## Estrutura

```
loja-feminina/
├── index.html           # estrutura do site
├── style.css            # estilos
├── script.js            # lógica e carrinho
├── hero.png
├── product-blouse.png
├── product-pants.png
├── product-dress.png
└── product-coat.png
```

---

## Stack

| Tecnologia | Uso |
|---|---|
| HTML5 semântico | estrutura e acessibilidade |
| CSS3 vanilla | design, animações, responsivo |
| JavaScript ES6+ | carrinho, filtros, interações |
| Google Fonts | Cormorant Garamond + Inter |
| localStorage | persistência do carrinho |
| IntersectionObserver | scroll reveal |

---

## Deploy

Por ser estático, funciona em qualquer plataforma de hospedagem:

| Plataforma | Como publicar |
|---|---|
| GitHub Pages | Settings → Pages → branch `main` |
| Vercel | importar o repositório no dashboard |
| Netlify | arrastar a pasta pro dashboard |

---

## Licença

MIT — veja o arquivo [LICENSE](LICENSE).
