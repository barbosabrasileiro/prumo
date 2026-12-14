<div align="center">

<img src="icons/icon-512.png" alt="Ícone do Prumo" width="140">

# Prumo

### Dieta e treino, no prumo.

Diário de **alimentação, treino e peso** que roda inteiro no navegador · instala como app · funciona offline · sem conta, sem servidor, sem rastreamento.

<br>

[![Licença MIT](https://img.shields.io/badge/licença-MIT-blue?style=for-the-badge)](LICENSE)
[![PWA](https://img.shields.io/badge/app-PWA%20offline-success?style=for-the-badge&logo=pwa&logoColor=white)](#-instalação)
[![JavaScript](https://img.shields.io/badge/JavaScript-sem%20dependências-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-desenvolvimento)
[![Privacidade](https://img.shields.io/badge/dados-só%20no%20seu%20aparelho-8A6A2F?style=for-the-badge)](#-privacidade-e-onde-ficam-seus-dados)

<br>

[**⚡ Abrir o app**](https://barbosabrasileiro.github.io/prumo/) &nbsp;·&nbsp;
[**📲 Instalar**](#-instalação) &nbsp;·&nbsp;
[**📊 Como usar**](#-como-usar) &nbsp;·&nbsp;
[**🧮 Cálculos**](#-como-os-números-são-calculados) &nbsp;·&nbsp;
[**🩺 Problemas?**](#-resolução-de-problemas) &nbsp;·&nbsp;
[**🤝 Contribuir**](#-contribuindo)

<br>

<!-- Quando tiver uma captura de tela, salve em docs/screenshot.png e troque esta linha por:
<img src="docs/screenshot.png" alt="Captura de tela do Prumo" width="320"> -->

</div>

---

## O que faz o Prumo?

Ele junta **o que você come, como você treina e como seu peso responde** em um só lugar, com números honestos e uma interface limpa. Abre rápido, respeita o tema do seu aparelho e não manda nada para lugar nenhum.

|   |   |
|---|---|
| 🍽️ **Alimentação** | Base com mais de 450 alimentos brasileiros (pratos do dia a dia, purês, lanches, suplementos e itens de dieta), porções caseiras, alimentos próprios, importação por CSV, atalhos de refeição e cópia de refeições de outros dias. Macros e fibras do dia em tempo real. |
| 🏋️ **Treino** | Musculação com séries e cargas, corrida e caminhada com distância e pace, plano semanal e evolução por exercício (1RM estimado e volume). |
| 🫀 **Corpo vivo** | Diagrama do corpo com cérebro, coração, pulmões, fígado, rins, intestino e seis grupos musculares que mudam de cor conforme treino, sono, leitura, tela, bebida e fumo. A silhueta acompanha o seu IMC. |
| ⚖️ **Peso e medidas** | Média móvel de 7 dias, projeção de chegada à meta, cintura, medidas corporais, gordura corporal estimada e fotos de progresso guardadas só no aparelho. |
| 🔥 **Balanço energético** | Metabolismo basal, gasto estimado e saldo do dia. O veredito usa a **média dos dias recentes**, não um dia isolado. |
| 🧭 **Alertas de perfil** | Avisa quando o treino é contado duas vezes ou quando a meta de calorias não cria déficit. |
| 🎯 **Assistente de metas** | Define calorias e macros a partir do seu objetivo, com travas de segurança para casos que pedem acompanhamento profissional. |
| 📈 **Relatórios** | Resumo por período, copiável com um toque, e exportação em CSV. |
| 🌗 **Dois temas** | Escuro (índigo e ciano) e claro, com o mesmo acento. Segue o tema do aparelho. |
| 🧭 **Primeiro uso guiado** | Assistente de metas em tela cheia (perfil começa vazio) e tutorial das telas principais. |
| 📲 **App de verdade** | Instala na tela inicial, funciona offline e avisa quando há versão nova. |

<details>
<summary><b>🔧 Como ele funciona por dentro</b></summary>

<br>

```mermaid
flowchart LR
    UI["🖼️ Interface<br/>HTML, CSS e JS puros"] <--> LS[("🗄️ localStorage<br/>dados e cópias diárias")]
    UI <--> IDB[("🖼️ IndexedDB<br/>fotos de progresso")]
    UI <-- "cache" --> SW["⚙️ Service Worker<br/>offline e aviso de versão"]
    SW -- "só ao atualizar" --> GH["🌐 GitHub Pages<br/>arquivos estáticos"]
```

- **Sem build:** são quatro arquivos (`index.html`, `style.css`, `foods.js`, `app.js`). Abrir no navegador já basta.
- **Rede só para atualizar:** depois da primeira visita, o app roda do cache. O Service Worker busca a versão nova quando há internet e pergunta se você quer atualizar.
- **Cópias automáticas:** a cada dia de uso o app guarda uma cópia local dos dados e mantém as 7 mais recentes, além do botão de desfazer.
- **Privacidade:** nenhuma conta, nenhuma telemetria, nenhuma requisição com seus dados.

</details>

---

## ⚡ Instalação

Não há nada para baixar: o Prumo é um app web. Abra **https://barbosabrasileiro.github.io/prumo/** e, se quiser, instale.

### 📱 Android (Chrome)

1. Abra o link acima.
2. Toque em **⋮ › Instalar app** (ou *Adicionar à tela inicial*).

### 🍎 iPhone e iPad (Safari)

1. Abra o link acima.
2. Toque em **Compartilhar › Adicionar à Tela de Início**.

### 💻 Computador (Chrome, Edge)

Clique no ícone de **instalar** na barra de endereço.

> [!TIP]
> Instalar o app ajuda o navegador a **proteger seus dados** contra limpeza automática. Em *Configurações › Dados* você vê se o armazenamento está protegido e pode pedir a proteção.

---

## 📊 Como usar

<table>
<tr>
<td width="50%" valign="top">

### 🚀 Primeiro uso
Abra o **assistente de metas**, informe idade, altura, peso e objetivo. O Prumo sugere calorias e macros e já alerta se algo no perfil estiver incoerente.

### 🍽️ Registrar o dia
Em **Alimentação**, escolha a refeição, busque o alimento e informe a porção. Use os **atalhos** para refeições que você repete e **copiar de outro dia** para ganhar tempo.

### 🏋️ Treinos
Em **Treinos**, escolha o exercício. Na musculação, anote séries, repetições e carga; na corrida, distância e tempo. A evolução aparece nos relatórios.

</td>
<td width="50%" valign="top">

### ⚖️ Peso
Pese-se em condições parecidas e registre em **Peso**. Olhe a **média de 7 dias**: a balança oscila por água e glicogênio, e a tendência importa mais que o número do dia.

### 🏠 Tela inicial
Mostra o veredito, o saldo, o anel de calorias, os macros e a sequência de dias no plano. As metas do dia e as conquistas ficam recolhidas, para quem gosta.

### 💾 Backup e troca de aparelho
**Configurações › Dados › Exportar backup** gera um único arquivo `.json`. No outro aparelho, use **Restaurar backup**. Faça isso toda semana.

</td>
</tr>
</table>

---

## 🧮 Como os números são calculados

| Etapa | Fórmula |
|---|---|
| **Metabolismo basal** | Mifflin-St Jeor: `10 × peso + 6,25 × altura − 5 × idade + 5` (homens) ou `− 161` (mulheres) |
| **Gasto cotidiano** | Basal × fator de atividade (1,2 · 1,375 · 1,55 · 1,725) |
| **Exercícios** | kcal líquidas pelo MET de cada atividade, somadas apenas se o fator **não** já incluir exercícios |
| **Saldo** | Calorias consumidas − gasto total estimado |
| **Gordura** | Cerca de 7.700 kcal equivalem a 1 kg de gordura |
| **Veredito** | Média do saldo dos últimos dias; com menos de 3 dias, a projeção de hoje |

São **estimativas** com margem de erro. A tendência de várias semanas vale mais que qualquer dia isolado.

---

## 🩺 Resolução de problemas

<details>
<summary>⚖️ <b>O app diz que vou engordar, mas estou comendo pouco</b></summary>

<br>

Confira o perfil. Dois casos comuns, ambos sinalizados por um alerta amarelo:

- **Treino contado duas vezes:** fator 1,375 ou maior com "o fator já inclui exercícios = Não". Use 1,2 com *Não*, ou 1,55 com *Sim*.
- **Meta acima do gasto:** se a meta de calorias está acima do gasto estimado, o saldo projetado é positivo. Use **Sugerir meta pelo déficit** em *Configurações › Perfil*.

</details>

<details>
<summary>🔄 <b>Publiquei uma versão nova, mas nada mudou</b></summary>

<br>

Quem já tem o app instalado vê a barra **Nova versão disponível**: toque em **Atualizar**. Se não aparecer, feche o app e abra de novo, ou force a atualização (`Ctrl + Shift + R` no computador).

</details>

<details>
<summary>🧹 <b>Meus dados sumiram</b></summary>

<br>

Os dados vivem no armazenamento do navegador. Eles podem sumir se você limpar os dados do site, trocar de navegador ou aparelho, ou, no Safari, ficar muitos dias sem abrir o site sem tê-lo instalado.

1. Restaure o último **backup** em *Configurações › Dados*.
2. Apagou algo sem querer? Restaure uma das cópias diárias (as 7 últimas datas de uso) listadas em *Configurações › Dados*. Elas ficam no mesmo armazenamento do navegador, então **não sobrevivem** à limpeza dos dados do site.
3. Para evitar o problema: **instale o app**, peça a proteção do armazenamento e exporte um backup toda semana.

</details>

<details>
<summary>📷 <b>As fotos de progresso não aparecem</b></summary>

<br>

Elas ficam no IndexedDB, que alguns modos de navegação privada bloqueiam. Abra o app em uma janela normal. As fotos **não entram no backup `.json`**; guarde-as à parte se forem importantes.

</details>

<details>
<summary>🗂️ <b>Onde ficam meus dados?</b></summary>

<br>

Tudo no navegador deste aparelho:

| Onde | Conteúdo |
|---|---|
| `localStorage` · `eclipse_fit_v1` | Perfil, dias, alimentos próprios, treinos, peso e medidas (a chave mantém o nome antigo por compatibilidade) |
| `localStorage` · `eclipse_fit_v1_auto_AAAA-MM-DD` | Cópias diárias automáticas (as 7 mais recentes) |
| `IndexedDB` · `eclipse_fit_photos` | Fotos de progresso |

</details>

> [!NOTE]
> Não achou a solução? [Abra uma issue](https://github.com/barbosabrasileiro/prumo/issues/new/choose) com o aparelho, o navegador e a versão do Prumo (*Configurações › Sobre*).

---

## 🔒 Privacidade e onde ficam seus dados

O Prumo **não usa nenhum serviço externo**: sem login, sem chave de API, sem análise de uso, sem fontes ou scripts de terceiros. A única conexão é o carregamento do próprio site e das atualizações a partir do GitHub Pages.

---

## 🛠️ Desenvolvimento

Sem build e sem dependências.

```bash
git clone https://github.com/barbosabrasileiro/prumo.git && cd prumo
python3 -m http.server 8000
# http://localhost:8000
```

```
index.html                   estrutura
style.css                    temas e componentes
foods.js, foods2.js          base de alimentos (foods2 = banco ampliado, IDs y0…)
tests/smoke.js               teste de fumaça (puppeteer): cd tests && npm i puppeteer && node smoke.js
app.js                       lógica e telas
sw.js                        cache offline e aviso de atualização
manifest.webmanifest, icons/ instalação como app
```

Para contribuir com código, veja o [guia de contribuição](CONTRIBUTING.md).

---

## ⚕️ Aviso de saúde

> [!IMPORTANT]
> O Prumo **não substitui médico ou nutricionista**. Os números são estimativas. Gestação, transtornos alimentares, doenças, uso de medicamentos, menores de 18 anos e metas agressivas pedem acompanhamento profissional. O app recusa definir déficit em alguns desses casos, mas não é um dispositivo médico.

---

## 🤝 Contribuindo

Bugs, ideias e *pull requests* são muito bem-vindos!

```bash
git checkout -b feature/minha-ideia
git commit -m "Adiciona minha ideia"
git push origin feature/minha-ideia
```

Depois, abra um **Pull Request**. ⭐ Se o Prumo ajuda você, deixe uma estrela no repositório.

## 📝 Licença

Software livre sob a **[licença MIT](LICENSE)**, sem qualquer garantia. Este projeto não é afiliado a nenhuma marca de saúde, nutrição ou fitness.

<div align="center">

<br>

Feito com ♥ e constância por [**Josuel Barbosa**](https://github.com/barbosabrasileiro) · também autor do [**Fonoteca**](https://github.com/barbosabrasileiro/fonoteca)

</div>
