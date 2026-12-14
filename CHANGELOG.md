# Changelog

## 2.5.0
- Assistente de primeiro uso pergunta o nome (opcional), que vai no backup e nos CSVs.
- Check-in semanal: compara a tendência real do peso (últimos 21 dias) com a esperada pela meta e sugere ajustar as calorias em até 200 kcal, com limite mínimo seguro. Só aparece com 4 ou mais dias de refeições registradas e sempre pede confirmação.
- Busca de alimentos mostra as calorias por porção ("1 unidade ≈ 120 kcal") e a medida padrão passa a ser a unidade natural do alimento, não 100 g.
- Avisos de Hoje ficam num único cartão recolhível, agora com lembretes dentro do app: água atrasada, pesagem há 7 dias ou mais e backup (com botão de compartilhar). Não são notificações do sistema: um app sem servidor não consegue enviá-las com o app fechado.
- Jornada com linguagem mais clara (Vitalidade, Força, Vigor, Mente, Sabedoria, Energia; "Avisos do dia"; "Dica do dia"); removido o "Recruta · Recruta" repetido.
- Gráficos com datas nas pontas, valor ao tocar e aviso quando há poucos pontos.
- Calendário mostra os motivos da cor ao tocar num dia, com botão para abrir o dia.
- Configurações: "Revisar alimentos" lista os mais usados que ainda não foram conferidos.
- Backup com número de esquema; avisa ao restaurar um arquivo de versão mais nova.
- Atalhos no ícone do app (Registrar refeição, Registrar peso, Anotar água); a cor da barra de status acompanha o tema; título e nome do app sem o "//".
- Acessibilidade: itens clicáveis que não eram botões agora recebem foco e respondem a Enter e Espaço.
- Código: 63 estilos inline repetidos viraram classes utilitárias; teste de fumaça em `tests/smoke.js` (puppeteer) e workflow opcional em `.github/workflows/smoke.yml`.

## 2.4.0
- Tela Hoje: o número do anel de calorias reduz conforme o tamanho e o rótulo quebra linha, sem passar do anel.
- Missões do dia: "Água na meta" leva ao cartão de água em Hoje; "Mexer o corpo" abre o registro de exercício em Treino.
- "Cache do dia" virou "Baú do dia".
- Progressão: o Boss Inércia agora mostra o caminho completo (peso inicial, meta, porcentagem) e marcos de 25%, 50%, 75% e 100%. O boss é a meta de peso inteira, não uma etapa.
- Musculação: com séries registradas, o gasto usa a carga total (kg × repetições) por minuto em relação ao seu peso para ajustar o MET (3 a 7). Sem séries, vale o esforço escolhido. A sessão mostra "(por carga)".
- Novas atividades: tênis de mesa (ping-pong), tênis, padel, vôlei, basquete e dança.
- Backup completo: o JSON agora inclui identificação (nome, versão, data) e as fotos de progresso, e restaura tudo. O CSV do diário passou a trazer nome, macros, sono, tela, leitura, álcool e cigarros; o de peso também leva o nome. Corrigido o CSV de alimentos, que usava vírgula decimal sem aspas.
- Calendário: tocar na data do topo abre o mês com cada dia colorido (bom, regular, ruim ou sem registro). Tocar em um dia abre esse dia.

## 2.3.0
- Base de alimentos ampliada de ~190 para mais de 450 itens (novo `foods2.js`): purês (batata, batata-doce, mandioca, abóbora), batata assada/rústica, tapiocas e crepioca, arroz refogado e à grega, quinoa, lasanha, feijoada, feijão tropeiro, strogonoff, cortes bovinos e suínos, peixes, lanches e salgados, pizzas, sopas, mais frutas, verduras e legumes, sucos e bebidas, molhos, doces, farinhas e sementes.
- Itens de dieta e treino: whey isolado, caseína, albumina, proteína vegetal, colágeno, creatina, maltodextrina, barra de proteína, tofu, proteína de soja texturizada, leites vegetais, skyr, adoçantes, cacau 100%, farelo de aveia, chia, linhaça.
- Mais apelidos de busca (ex.: "pure", "aipim", "macaxeira", "miojo", "hot dog"). Os IDs dos alimentos antigos não mudaram, então favoritos e ajustes continuam valendo.
- Valores são aproximados (base TACO/TBCA e rótulos comuns). Você pode editar qualquer alimento e marcar como conferido.

## 2.2.1
- Atualização mais confiável: o service worker ignora o cache HTTP do navegador, o app verifica a versão publicada ao abrir e ao voltar para o primeiro plano, e mostra o aviso "Atualizar" mesmo quando o service worker antigo está preso. "Verificar atualização" em Sobre usa o mesmo caminho.

## 2.2.0
- Primeiro uso: o perfil agora começa vazio. Um assistente em tela cheia (5 passos, com validação na própria tela) calcula calorias, macros e água; ao concluir, um tutorial guiado mostra as telas principais. "Rever tutorial" fica em Configurações e Sobre.
- Quem já usava o app mantém os dados. Aparelhos sem uso real (só os valores de exemplo antigos) passam pelo assistente.
- Interface mais limpa e coesa: um só acento, cantos arredondados em todo o app, tipografia do sistema (números em mono), sem linhas de varredura e sem textos em caixa-alta. Tema claro com o mesmo acento do escuro.
- Navegação em 5 abas: Hoje, Dieta, Treino, Corpo e Progresso (Peso + Relatórios). A aba Hoje ficou enxuta (anel de calorias, macros, água, peso); Jornada e Análise ficam a um toque.
- Diálogos próprios no lugar de alert, confirm e prompt do navegador. Janelas fecham tocando fora ou com Esc.
- Campos de texto com 16 px (evita o zoom automático no iPhone) e foco visível para teclado.
- Gráficos usam as cores do tema; textos antigos ("Eclipse Fit", "operador") removidos.

## 2.1.0
- Nova identidade cyberpunk anos 90: preto profundo, ciano e magenta, tipografia de terminal, painéis com cantos recortados e barras segmentadas. Tema claro em papel térmico.
- Diagrama do corpo redesenhado: silhueta com curvas, mãos e pés, órgãos e músculos mais fiéis, rótulos de scan e cores de status neon. Tocar numa parte atualiza só o diagrama e o detalhe, sem recarregar a tela.
- Mais leve: removidas as pétalas animadas em tela cheia, o desfoque do cabeçalho, o fundo fixo e as animações que rodavam a cada toque. Cálculos do dia passam a ser reaproveitados dentro da mesma tela, o backup automático é adiado e a troca de emojis por ícones roda uma vez por quadro.
- Textos do painel trocados do tema RPG oriental para o tema de operador (patentes, setores, alertas do sistema). Seus dados e o XP continuam os mesmos.

## 2.0.0
- Rebranding RPG: herói com avatar, classe e nível, atributos (HP, FOR, VIG, MEN, SAB, ENE), Sensei com avisos e dicas, missões diárias e semanais, baú do dia, mapa da jornada e chefe da meta de peso.
- Novas missões de hábitos (sono, leitura, tela, sem álcool, sem fumo) que também rendem XP.
- Nova identidade: Noite de Kyoto (escuro) e Pergaminho (claro).

## 1.4.0
- Nova aba Corpo: diagrama com órgãos e músculos que mudam de cor conforme os hábitos, silhueta que acompanha o IMC e Índice Prumo.
- Novos registros: sono, leitura (páginas e assunto), tempo de tela, bebida alcoólica e fumo, com tipo e quantidade.

## 1.3.4
- Início reescrito em linguagem direta: frase única explicando o saldo, três números (comeu, meta, gasto) e dica do que a projeção assume.

## 1.3.3
- Início: a projeção do dia agora é identificada como "pelo plano" e explica o que assume.
- O anel de calorias mostra "da meta" junto da porcentagem.

## 1.3.2
- Ícone de configurações trocado por uma engrenagem.

## 1.3.1
- Nome do desenvolvedor: Josuel Barbosa.

## 1.3.0
- Créditos do desenvolvedor e links do projeto na aba Sobre.
- README, templates de issue e metadados de compartilhamento.

## 1.2.0
- Nova identidade visual: grafite e latão (escuro), papel e tinta (claro).
- Ícones SVG no lugar de emojis, anel de calorias e metas do dia recolhidas.

## 1.1.0
- Aba Sobre, alertas de perfil, veredito pela média dos dias, aviso de nova versão e armazenamento protegido.

## 1.0.0
- Primeira versão publicada como Prumo.
