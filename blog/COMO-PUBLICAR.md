# Blog do estúdio: publicação diária

Este é o roteiro da tarefa agendada (segunda a sexta, 7h de Brasília). Os posts vão ao ar sozinhos, sem aprovação do Caio, por decisão dele. Por isso as regras abaixo são obrigatórias.

## 1. Buscar
- Use a busca na web (modo "extended") para encontrar notícias publicadas nos **últimos 3 dias** sobre: logo e rebranding de marcas conhecidas, identidade visual, design gráfico, tipografia de marca e embalagem.
- Faça várias buscas no mesmo turno, em inglês e em português. Exemplos: "unveils new logo", "rebrand new visual identity", "new brand identity design studio", "nova identidade visual", "novo logo".
- **Só fontes de referência**: Creative Bloq, Dezeen, It's Nice That, Creative Review, Design Week, Fast Company, Brand New (UnderConsideration), The Dieline, Wallpaper, 9to5Mac (para Apple), sites de imprensa de grandes marcas, Meio & Mensagem, ABC da Comunicação, Marcas pelo Mundo. Nada de blogs anônimos, agregadores de SEO ou páginas de venda.
- Abra cada matéria candidata com a leitura de páginas (WebFetch) e peça: os fatos (o que mudou, quem desenhou, data) e o endereço exato da imagem principal (og:image).
- **Só use matérias com imagem.** Se a leitura não devolver o endereço da imagem principal, procure a mesma notícia em outra fonte de referência que tenha imagem (o site do estúdio que fez o projeto costuma ter). Se nenhuma tiver, descarte a notícia. Todo post precisa ter o campo `imagem` preenchido.
- **A imagem precisa abrir embutida no blog.** Alguns sites bloqueiam que outros sites mostrem as imagens deles. A **Design Week** faz isso (proteção da Cloudflare): a matéria pode ser usada como fonte, mas a imagem nunca. Copie o endereço da og:image exatamente como ela vem (nunca monte ou adivinhe o caminho). Quando a imagem vier de um site diferente da matéria, preencha `imagem_fonte` com o nome desse site, para o crédito sair certo. Bons lugares para a imagem: o site do estúdio que fez o projeto, Creative Boom, Abduzeedo, The Brand Identity, 1000 Logos, Ads of the World.

## 2. Escolher
- **Até 3 posts por dia.** Se não houver nada bom, não publique nada e encerre.
- Não repita: compare o `url` e o assunto com `blog/posts.json`. A mesma notícia em outra fonte também conta como repetida.
- Prefira mudanças de marca com desenho para comentar. Evite fofoca, política e notícias que não sejam de design.

## 3. Escrever (português do Brasil)
Cada post entra no começo de `blog/posts.json`, neste formato:

```json
{
  "slug": "AAAA-MM-DD-palavras-curtas-sem-acento",
  "data": "AAAA-MM-DD (data da notícia)",
  "titulo": "frase clara, até 90 caracteres",
  "linha_fina": "uma frase que completa o título",
  "texto": ["parágrafo 1: o fato", "parágrafo 2: contexto, quem fez, reação"],
  "por_que_importa": "2 ou 3 frases com o olhar do estúdio: construção, simplicidade, aplicação, método",
  "fonte": "nome do site",
  "url": "endereço da matéria original",
  "imagem": "endereço da og:image da matéria (obrigatório)",
  "imagem_fonte": "só quando a imagem vem de outro site: nome desse site (opcional)",
  "tags": ["Rebranding", "..."]
}
```

Regras de texto:
- **Com as suas palavras.** Nunca copie frases da matéria. No máximo uma citação curta, entre aspas e atribuída.
- **Só fatos que estão na matéria.** Não invente designer, data, número ou citação. Se a matéria não disser quem desenhou, não diga.
- Sem travessão (—), sem emoji, sem jargão ("disruptivo", "inovador"). Tom do estúdio: claro, um pouco formal, explica o porquê.
- **Não baixe imagens.** O campo `imagem` guarda só o endereço da imagem no site original; o blog mostra direto de lá, com crédito. Se um dia ela deixar de carregar, o site mostra um bloco cinza com o nome da fonte. As capas nunca usam os símbolos do estúdio, por decisão do Caio (dez/2026).
- No site, o nome da seção é apenas **Blog**. Não use outro nome para ela.

## 4. Gerar e conferir
```
pip install svgelements cairosvg pillow --break-system-packages
python3 build.py
python3 -m http.server 8791 &
```
Abra no Playwright `http://localhost:8791/`, `http://localhost:8791/blog/` e a página de cada post novo, no desktop (1440) e no celular (390). Confira: sem erro no console, sem rolagem horizontal, título e texto aparecendo, e a imagem de cada post novo carregada (bloco cinza com o nome da fonte quer dizer imagem bloqueada: troque por outra fonte). Valide o JSON (`python3 -c "import json;json.load(open('blog/posts.json'))"`).

Se algo der errado e você não conseguir corrigir, **não publique**.

## 5. Publicar
```
git add blog index.html
git commit -m "Blog: posts de AAAA-MM-DD"
git push origin HEAD:main
```
Use as linhas de atribuição pedidas pela sessão no fim da mensagem de commit. O GitHub Pages publica em 1 ou 2 minutos.

## Remover um post
Se o Caio pedir para tirar um post, apague o item de `blog/posts.json`, rode `python3 build.py` (a pasta do post some sozinha) e publique.
