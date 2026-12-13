# Contribuindo com o Prumo

Obrigado por ajudar! Bugs, ideias e pull requests são bem-vindos.

## Rodar localmente

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Não há build nem dependências. Para testar o modo offline, use a versão servida por `http://localhost`, não abra o `index.html` direto do disco.

## Lançar uma versão nova

O app guarda os arquivos em cache para funcionar offline. Para que quem já o tem instalado receba a atualização, mude a versão nos quatro lugares:

1. `APP_VER` em `app.js`: número mostrado em *Configurações › Sobre*.
2. `?v=` em `index.html`: número nos links de `style.css`, `foods.js` e `app.js`.
3. `V` em `sw.js`: nome do cache. Mudar dispara o aviso "Nova versão disponível".
4. `F` em `sw.js`: lista de arquivos para uso offline. Ajuste só se criar ou renomear arquivos.

Depois registre a mudança no [CHANGELOG](CHANGELOG.md).

## Antes de abrir o pull request

- Teste as abas Início, Alimentação, Treinos, Peso, Relatórios e Configurações, nos temas claro e escuro.
- Não adicione scripts, fontes ou serviços externos: o Prumo funciona offline e não envia dados a ninguém.
- Mantenha a chave interna de armazenamento (`eclipse_fit_v1`) para não quebrar backups existentes.
