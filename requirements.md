# Requisitos do Food's Katia

- Apresentar cardápio digital com cachorro-quente e marmitas.
- Permitir adicionar produtos ao carrinho e revisar quantidades e total.
- Permitir selecionar entrega ou retirada, meio de pagamento entre maquininha e dinheiro, e campo de troco quando necessário.
- Preparar a mensagem do pedido para envio voluntário pelo cliente ao WhatsApp do estabelecimento.
- Permitir que clientes instalem o cardápio como web app quando o navegador suportar instalação PWA.
- Exibir instruções de instalação dentro do site para navegadores que não exponham o prompt automático.
- Manter funcional o build estático em `dist/public`, usado para publicação em hospedagem estática como Netlify.
- Não interceptar nem guardar requisições de API no cache do service worker.
- Manter claro que itens e preços atuais são demonstrativos.

- Exibir o endereço de retirada informado pela proprietária, com mapa incorporado e link para navegação.
- Incluir endereço e link do mapa na confirmação de pedido por retirada enviada ao WhatsApp.
