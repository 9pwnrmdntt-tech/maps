# Maps — mapa pixel art de Portugal

Mapa desenhado em pixel art sobre dados reais abertos, com rotas a
pé, de bicicleta, skate, carro e autocarro, lugares guardados
(Casa, Trabalho, marcadores), partilha de viagem ao vivo
(código de 4 caracteres e link direto para acompanhar), eventos
locais, mapa offline, ecrã sempre aceso e rotas programadas
(Definições → Rotas programadas: abrir o mapa até 1h30 antes
de sair, num dia programado, inicia a viagem sozinha). Funciona como app:
depois da primeira abertura com internet, guarda os dados devagar
em segundo plano e abre offline a partir do ícone do ecrã
principal.

**Os teus dados nunca saem do telemóvel.** Casa, Trabalho,
marcadores, veículo e definições ficam guardados localmente em
cada aparelho (nada disso vai para o GitHub). Para trocar de
telemóvel: Definições → Backup → Exportar / Importar.

## Publicar no GitHub Pages (grátis)

### 1. Criar a conta e o repositório
1. Cria conta em https://github.com (se ainda não tens).
2. Botão **+** (canto superior direito) → **New repository**.
3. Nome, por exemplo: `maps` · visibilidade **Public** ·
   **Create repository** (não marques "Add a README").

### 2. Subir os ficheiros
São ~500 ficheiros (o mapa inteiro), por isso o método certo é o
**GitHub Desktop** (grátis, Windows/Mac) ou o `git` na linha de
comandos — o upload pelo site só aceita 100 ficheiros de cada vez.

**Com GitHub Desktop (mais fácil):**
1. Instala de https://desktop.github.com e entra com a tua conta.
2. **File → Clone repository** → escolhe o repositório `maps`.
3. Copia **todo o conteúdo desta pasta** para dentro da pasta do
   repositório clonado (o `index.html` tem de ficar na raiz).
4. No GitHub Desktop: escreve um resumo (ex.: "Maps v1") →
   **Commit to main** → **Push origin**.

**Com git na linha de comandos:**
```bash
git clone https://github.com/O-TEU-UTILIZADOR/maps.git
# copia o conteúdo desta pasta para dentro de maps/
cd maps
git add .
git commit -m "Maps v1"
git push
```

**Só pelo site (sem instalar nada):** no repositório,
**Add file → Upload files** e arrasta as pastas por partes
(primeiro os ficheiros da raiz, depois `assets/` em várias
remessas de <100 ficheiros, mantendo a estrutura). Funciona, mas
dá mais trabalho.

### 3. Ligar o GitHub Pages
1. No repositório: **Settings → Pages**.
2. Em **Build and deployment → Source**: `Deploy from a branch`.
3. Branch: `main` · pasta: `/ (root)` → **Save**.
4. Espera 1–2 minutos. O link fica:
   `https://O-TEU-UTILIZADOR.github.io/maps/`

### 4. Instalar no telemóvel
- **iPhone (Safari):** abre o link → Partilhar →
  **Adicionar ao ecrã principal**.
- **Android (Chrome):** abre o link → menu ⋮ →
  **Adicionar ao ecrã principal / Instalar app**.

Na primeira abertura com internet, o mapa guarda-se devagar em
segundo plano (barrinha em baixo; o progresso fica guardado e
retoma se fechares). Depois disso abre offline. Rotas, horários
ao vivo, trânsito e eventos atualizam quando há rede; de 6 em 6
horas há uma atualização lenta em segundo plano.

## Atualizar
Quando houver versão nova: substitui os ficheiros no repositório
(Commit + Push, ou upload por cima). Quem abrir o link recebe a
versão nova; os lugares guardados de cada pessoa ficam intactos
no telemóvel dela.

## Estrutura
- `index.html` — a app inteira (interface, desenho, rotas)
- `assets/` — dados do mapa (região norte em detalhe, Portugal,
  lugares pesquisáveis, horários do Minho, zonas de ruas/casas),
  ícones pixel art e o áudio do cartão de bloqueio
- `manifest.webmanifest` + `sw.js` — instalação como app e
  abertura offline
- `.nojekyll` — diz ao GitHub Pages para servir os ficheiros tal
  como estão

## Fontes e licenças dos dados
- Mapa, ruas, casas e negócios: © contribuidores do
  [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL)
- Horários do Minho: GTFS oficial do
  [Minho Access Point](https://minhoaccesspoint.eu/) (CC BY 4.0)
- Rotas: OSRM e Valhalla (FOSSGIS) · horários: Transitous ·
  tempo: IPMA · autocarros STCP ao vivo: dados abertos do Porto
  (CC0) · preços de combustível: DGEG · eventos: agendas das
  câmaras municipais

Sem dados abertos utilizáveis (e por isso fora das opções):
rede Alto Minho e Rede Expressos — a app avisa quando a viagem
toca essa zona.
