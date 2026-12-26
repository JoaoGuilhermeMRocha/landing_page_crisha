<div align="center">

# Crisha Móveis Planejados

**Móvel feito para o seu espaço.**

Landing page da Crisha, marcenaria de móveis planejados: mostra os trabalhos e leva o cliente direto para o orçamento no WhatsApp.

[![Instagram](https://img.shields.io/badge/@crishamoveisplanejados-instagram-d0a04f?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/crishamoveisplanejados/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem build](https://img.shields.io/badge/sem_build-zero_depend%C3%AAncias-0c0b0a?style=flat-square)
![Status](https://img.shields.io/badge/status-preparando_para_publicar-d0a04f?style=flat-square)

</div>

<p align="center">
  <img src=".github/imagens/computador.jpg" alt="Abertura do site no computador: título 'Móvel feito para o seu espaço' ao lado de um armário de portas ripadas que se abre e mostra a foto de uma cozinha planejada" width="74%">
  &nbsp;
  <img src=".github/imagens/celular.jpg" alt="O mesmo site no celular" width="21%">
</p>

## Destaques

- **Um armário de verdade na abertura**: quatro folhas ripadas de porta camarão que se dobram no trilho, acendem a fita de LED e revelam um trabalho da Crisha. "Abrir outro" fecha, troca a foto e abre de novo.
- **Produtos em janelas**: cada um com a própria mensagem pronta para o WhatsApp ("quero orçamento de…").
- **Fotos reais** dos trabalhos da Crisha, com as cores dos móveis deles (fendi das portas, madeira avermelhada) e o preto e dourado do logo.
- **Funciona sem JavaScript**: os contatos já vêm escritos no HTML e os produtos aparecem em lista.
- **Sem formulário e sem cookie**: nenhum dado pessoal guardado. O contato é por WhatsApp, telefone e Instagram.

## Rodar no computador

```bash
python3 -m http.server 8092
```

Depois abra <http://127.0.0.1:8092>.

<details>
<summary><b>Arquivos e como mudar</b></summary>

<br>

| Arquivo | O que faz |
| --- | --- |
| `index.html` | A página inteira. WhatsApp, telefone e Instagram já vêm escritos, para funcionar sem JavaScript |
| `config.js` | Dados da Crisha. Campo vazio não aparece no site |
| `estilo.css` | Visual. Cores e fontes nos tokens do `:root` |
| `site.js` | Contatos, textos, menu, revelar ao rolar, o armário da abertura e as janelas dos produtos |
| `imagens/trabalhos/` | Fotos dos trabalhos |
| `imagens/previa.jpg` | Prévia do link no WhatsApp (1200×630) |

- **Contatos e endereço:** edite o `config.js`.
- **Fotos do armário:** troque os `<img>` dentro de `.armario__fundo` no `index.html`. O `alt` vira a legenda.
- **Cores:** sobre fundo claro, use `--ouro-escuro`, por contraste.

</details>

## Créditos

Fotos e marca © Crisha Móveis Planejados, usadas com autorização. Fontes [Marcellus](https://fonts.google.com/specimen/Marcellus) e [Figtree](https://fonts.google.com/specimen/Figtree), servidas pelo Google Fonts.

## Licença

Em definição. As fotos e a marca da Crisha não entram em licença de código: pertencem a ela.

---

<div align="center">
<sub>Feito por <a href="https://arsystems.com.br"><b>A.R Systems</b></a> · quer um site assim para o seu negócio? <a href="https://arsystems.com.br">Fale comigo</a></sub>
</div>
