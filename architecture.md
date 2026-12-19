# Arquitetura do Food's Katia

A interface é uma aplicação React compilada pelo Vite. O build estático destinado ao Netlify fica em `dist/public`; itens do cardápio e preços de demonstração ficam no frontend. O cliente prepara o pedido e abre um link `wa.me` com a mensagem preenchida.

O contrato PWA fica no `client/public/manifest.webmanifest`, no service worker `client/public/sw.js` e nos ícones em `client/public/icons/`. O Vite copia esses arquivos para a raiz publicada. O service worker mantém a página e os assets estáticos disponíveis após uma primeira visita online; requisições `/api/` não entram no cache. O botão de instalação usa o prompt nativo quando disponível e explica os passos de instalação manual nos demais navegadores.

Para testar o pacote publicado, execute `pnpm build:static` e publique o conteúdo de `dist/public`. A instalação PWA exige HTTPS em hospedagem pública; `localhost` é tratado como origem segura durante desenvolvimento.


O ponto de retirada é apresentado em uma seção pública responsiva com mapa incorporado por busca de endereço e link compartilhado do Google Maps. No checkout, a opção Retirada exibe o endereço e o link; os dois também são acrescentados à mensagem do pedido. A integração funciona no build estático sem chave de API.
