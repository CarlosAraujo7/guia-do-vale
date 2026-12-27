# Guia do Vale

Guia e álbum de progresso de Stardew Valley 1.6 para celular, em português. É um site estático, sem instalação de pacotes.

- `index.html`, `style.css`, `app.js`: telas, estilo e navegação.
- `nucleo.js`: progresso salvo, listas e contas de perfeição.
- `arte.js`: moradores, galinha e paisagens desenhados por código.
- `som.js`: efeitos sonoros gerados na hora e animações de comemoração.
- `ia.js`: conversa com o Gemini. Largam 3 modelos por pergunta e vale o primeiro a responder. A lista fica em `MODELOS`.
- `conteudo.js`: textos escritos à mão (personagens, roteiro, festivais, plantações, nozes, recados).
- `plano.js`: plano por dias do Centro Comunitário no ano 1, ligado aos conjuntos padrão.
- `dados.js`: gerado por `python ferramentas/gerar_dados.py` a partir de `ferramentas/fontes/`. Não editar à mão.
- `sw.js`: funcionamento sem internet. Ao publicar arquivos novos, inclua-os na lista `ARQ`.

Rodar no computador: `python -m http.server 5178` nesta pasta e abrir http://localhost:5178.

O progresso e a chave do Gemini ficam só no navegador de quem usa. Nunca coloque a chave nos arquivos.

Dados: [stardew.app](https://github.com/communitycenter/stardew.app) (MIT) e [stardewids](https://github.com/MateusAquino/stardewids). Stardew Valley e suas imagens pertencem à ConcernedApe. Projeto de fã, sem fins comerciais.
