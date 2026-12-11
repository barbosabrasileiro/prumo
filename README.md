# Prumo

Diário de **alimentação, treino e peso** que roda inteiro no navegador. Sem conta, sem servidor, sem rastreamento: os dados ficam no `localStorage`/IndexedDB do seu aparelho. Funciona offline e pode ser instalado como app (PWA).

> Dieta e treino, no prumo.

## Usar

Abra a página publicada no GitHub Pages e, no celular, use *Adicionar à tela inicial* / *Instalar app*.

## Backup

Seus dados só existem neste navegador. Em **Configurações** use o backup (JSON) com frequência e importe-o ao trocar de aparelho ou de navegador.

## Rodar localmente

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Estrutura

- `index.html`, `style.css`, `foods.js`, `app.js`: o app (sem dependências)
- `sw.js`: cache offline
- `manifest.webmanifest` e `icons/`: instalação como app

## Licença

MIT
