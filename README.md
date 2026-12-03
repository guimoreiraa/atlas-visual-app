# Atlas Visual de Anestesiología — app web (MVP)

**No ar:** https://atlas-visual-app.vercel.app · **Embed:** https://atlas-visual-app.vercel.app/embed
**Repo:** https://github.com/guimoreiraa/atlas-visual-app (todo push na `main` publica automático na Vercel)

App web da biblioteca de mapas mentais, feito para gravar a demo da mini-VSL.
Funciona **offline**, sem instalar nada e sem build.

---

## 1. Como abrir

Na pasta tem 3 atalhos:

| Arquivo | O que faz |
|---|---|
| `1 - Abrir o app.bat` | abre o app normal (navegação livre) |
| `2 - Abrir em modo demo.bat` | abre já com o **recorrido automático** (cursor animado) |
| `3 - Ver o embed (moldura).bat` | abre o app dentro de uma moldura de navegador (versão para colar no site) |

Se preferir, abra o `index.html` direto no Chrome. Para o modo demo manual, adicione `?demo=1`
no final do endereço ou aperte **D** dentro do app.

### Atalhos

- `/` → foca a busca
- `Esc` → fecha o visor ampliado / volta / **para o demo**
- `←` `→` → mapa anterior/próximo
- `D` → inicia o recorrido automático

---

## 2. Gravando a demo (o que mostrar)

O modo demo faz sozinho, em loop (~35 s por volta), na ordem:

1. digita **“evaluación de la vía aérea”** na busca
2. abre o mapa da avaliação da via aérea
3. dá **zoom** no mapa (2×) — mostra que o texto continua legível
4. abre em **tela cheia** e amplia mais
5. salva em **favoritos**
6. volta, filtra **Farmacología**, abre outro mapa
7. vai para **Bonos incluidos**
8. volta ao início e repete

Dicas de gravação:

- Grave em **1920×1080**, Chrome em **F11** (tela cheia) — o cursor do mouse some sozinho no modo demo.
- O loop se repete: comece a gravar e corte no editor onde quiser.
- Quer pausar num ponto? Aperte `Esc` (para o demo, mostra seu cursor de novo).
- Se quiser um take mais curto, grave só os primeiros ~20 s (busca → mapa → zoom → tela cheia).

Sugestão de narração por cima (take único, ~25 s):
> “Olha como é simples: você entra na biblioteca, busca o tema… abre o mapa… e pode dar zoom em cada bloco, porque é em alta resolução. Salva nos favoritos o que vai cair na prova, e baixa o PDF pra imprimir. Tudo em 10 volumes, do jeito que você repassa.”

---

## 3. Estrutura

```
atlas-web/
├─ index.html                 ← o app
├─ manifest.webmanifest       ← nome, cores e ícones do app instalado (PWA)
├─ sw.js                      ← funcionamento offline (não precisa mexer ao adicionar mapas)
├─ embed.html                 ← app dentro de moldura de navegador (para o site)
├─ assets/
│  ├─ icons/                  ← ícones do app instalado
│  ├─ css/app.css
│  ├─ js/data.js              ← TÍTULOS, VOLUMES, CATEGORIAS, BONOS
│  ├─ js/app.js               ← lógica, busca, zoom, favoritos, demo
│  └─ mapas/                  ← 210 mapas em .webp (1400 px) + th/ (miniaturas 620 px)
├─ quiz/                      ← módulo Simulacros (versão de teste)
│  ├─ questoes.json           ← perguntas (PLACEHOLDER, falta revisão médica)
│  ├─ storage.js              ← acesso e progresso (trocar por Supabase aqui)
│  └─ quiz.js                 ← telas; OFFER_URL fica no topo
└─ README.md
```

Os mapas vieram da pasta `IMAGENS PARA TRADUZIR/01 - Mapas mentais` (os `.png` originais e os `V01-P001…P020`, `V02-P021…P040`, `V03-P041…P060`, `V04-P061…P080`, `V05-P081…P100`, `V06-P101…P120`, `V07-P121…P140`, `V08-P141…P160`, `V09-P161…P180` e `V10-P181…P200`),
já convertidos para `.webp` (de ~2,4 MB para ~250 KB cada, mesma qualidade visual na tela).

---

## 4. Editar títulos, textos e volumes

Tudo em `assets/js/data.js`:

- `VOLS` → nome e cor de cada volume (a quantidade de mapas é contada sozinha a partir de `MAPS`)
- `CATS` → chips de filtro
- `MAPS` → cada mapa: `id`, `vol`, `cat`, `title`, `desc`, `tags`, `file`
- `BONOS` → os 4 bônus do Plan Completo

## 5. Adicionar um mapa novo

1. Salve a imagem em `assets/mapas/` (ex.: `21.webp`, 1400 px de largura) e a miniatura em
   `assets/mapas/th/21.webp` (620 px).
2. Abra `data.js` e copie um bloco, trocando `id`/`file` para `"21"` e os textos.
3. Pronto — o app recalcula contadores, volumes e filtros sozinho.

> Dica: converter em lote com ffmpeg →
> `ffmpeg -i 21.png -vf scale=1400:-2 -quality 82 assets/mapas/21.webp`
> `ffmpeg -i 21.png -vf scale=620:-2 -quality 76 assets/mapas/th/21.webp`

---

## 6. Publicar

- **Vercel / Netlify**: arraste a pasta `atlas-web` na tela de deploy (não precisa configurar nada).
- Só o `index.html` + `assets/` + `quiz/` já bastam.

### Colar no site (embed)

Opção simples — iframe da página com moldura:

```html
<iframe src="https://SEU-DOMINIO/embed.html"
        style="width:100%;max-width:1240px;aspect-ratio:16/10;border:0;border-radius:14px;display:block;margin:0 auto"
        loading="lazy" title="Atlas por dentro"></iframe>
```

Ou só o app puro, sem moldura:

```html
<iframe src="https://SEU-DOMINIO/index.html?demo=1"
        style="width:100%;max-width:1240px;aspect-ratio:16/10;border:0;border-radius:14px;display:block;margin:0 auto"
        loading="lazy"></iframe>
```

---

## 7. O que é MVP (e o que ficou de fora)

Pronto e funcionando: biblioteca com 210 mapas reais, busca instantânea, filtros por
categoria, filtro por volume, favoritos (salvos no navegador), visor com zoom e
tela cheia, tela de bônus, toasts de download e recorrido automático.

Ficou de fora de propósito (dá pra adicionar depois, sem refazer nada):

- download real do PDF (hoje mostra o feedback e não salva arquivo)
- login / área de membros
- versão mobile caprichada (funciona, mas o foco foi a gravação em desktop)
