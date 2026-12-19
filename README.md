

## Instalar como web app (PWA)

O projeto inclui manifesto, ícones de instalação, service worker e um botão **Instalar app** no cabeçalho. Em navegadores compatíveis, o botão abre o diálogo nativo de instalação. O navegador também pode mostrar seu próprio ícone de instalação na barra de endereço ou no menu. Esse controle é decidido pelo navegador e não pode ser forçado pelo site.

Gere a versão estática antes de publicar:

```bash
pnpm build:static
```

No Netlify, publique `dist/public`. O site precisa estar em HTTPS para permitir a instalação PWA; o domínio padrão do Netlify já fornece HTTPS. Se usar upload manual, envie o conteúdo da pasta `dist/public` depois de cada build.

- **Android / Chrome:** use **Instalar app** no site, ou o menu do navegador e escolha **Instalar app** ou **Adicionar à tela inicial**.
- **Chrome ou Edge no computador:** clique no ícone de instalação que o navegador mostrar na barra de endereço, ou no botão do cabeçalho.
- **iPhone / Safari:** abra o menu **Compartilhar**, escolha **Adicionar à Tela de Início** e confirme. O Safari não usa o mesmo prompt nativo do Chrome.

O service worker guarda a página e arquivos estáticos após a primeira visita online. Ele não guarda requisições de API nem pedidos. Para substituir um ícone ou manifesto, faça novo build e publique novamente. O cabeçalho Netlify em `client/public/_headers` evita manter versões antigas do service worker em cache.


## Endereço de retirada

O endereço do ponto de retirada, o link compartilhado do Google Maps e a URL do mapa incorporado ficam nas constantes `PICKUP_ADDRESS`, `PICKUP_MAP_URL` e `PICKUP_EMBED_URL`, em `client/src/pages/Home.tsx`. Se o endereço mudar, atualize essas constantes e confira também o local exibido no checkout. Depois, execute `pnpm build:static` e publique novamente `dist/public` no Netlify.
# Foods-Katia
