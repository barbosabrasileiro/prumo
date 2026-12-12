# Prumo

**Dieta e treino, no prumo.** Diário de alimentação, treino e peso que roda inteiro no navegador: sem conta, sem servidor, sem rastreamento.

**Use agora:** https://barbosabrasileiro.github.io/prumo/

## Recursos

- **Alimentação:** base de alimentos brasileiros, porções caseiras, atalhos de refeição e macros do dia.
- **Treino:** musculação com séries e cargas, corrida e caminhada com pace, evolução por exercício.
- **Peso:** média móvel de 7 dias, projeção de chegada à meta e relatórios.
- **Balanço energético:** metabolismo basal (Mifflin-St Jeor), gasto estimado e veredito pela média dos dias recentes.
- **Alertas de perfil:** avisa quando o treino é contado duas vezes ou quando a meta não cria déficit.
- **Temas:** escuro (grafite e latão) e claro (papel e tinta).
- **PWA:** instala na tela inicial e funciona offline.

## Privacidade

Tudo fica no `localStorage` e no IndexedDB do seu aparelho. Nenhum dado é enviado a servidores. Faça backup (JSON) em *Configurações → Dados* e restaure ao trocar de aparelho ou navegador.

## Instalar como app

No celular, abra o link acima e use *Adicionar à tela inicial*. No computador, use o ícone de instalar na barra de endereço.

## Desenvolvimento

Sem build e sem dependências.

```bash
python3 -m http.server 8000
# http://localhost:8000
```

```
index.html          estrutura
style.css           tema e componentes
foods.js            base de alimentos
app.js              lógica e telas
sw.js               cache offline e aviso de atualização
manifest.webmanifest, icons/   instalação como app
```

Ao publicar uma versão nova, atualize `APP_VER` em `app.js`, o `?v=` em `index.html` e a constante `V` e a lista `F` em `sw.js`.

## Contribuir

Issues e sugestões são bem-vindas: https://github.com/barbosabrasileiro/prumo/issues

## Aviso

O Prumo não substitui médico ou nutricionista. Os números são estimativas.

## Autor

Feito por [Josuel Barbosa](https://github.com/barbosabrasileiro) (@barbosabrasileiro), também autor do [Fonoteca](https://github.com/barbosabrasileiro/fonoteca): gerencie sua biblioteca e toque músicas online.

## Licença

[MIT](LICENSE) © 2026 Josuel Barbosa
