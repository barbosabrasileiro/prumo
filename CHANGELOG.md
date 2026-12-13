# Changelog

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
