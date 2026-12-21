# Vitrine — Cápsulas Artesanais de Chá Gourmet

Aplicação web responsiva (mobile-first) pronta para o link da bio do Instagram, com montador interativo de kits sob encomenda, envio formatado para o WhatsApp Business, FAQ em acordeão e painel interno **Área da Marca**.

## Como personalizar antes de publicar

Abra o arquivo `config.js` e edite apenas o bloco `BRAND_CONFIG`:

- **WhatsApp Business:** altere `whatsappNumber` (formato `55` + DDD + número, somente dígitos).
- **Instagram:** altere `instagramHandle` e `instagramUrl`.
- **Preços dos Kits:** altere o campo `price` dentro de `kits` (Caixa Degustação, Caixa Clássica e Caixa Presente).
- **Adicional de Creatina (opcional):** altere `creatineExtraPerCapsule` caso queira cobrar um acréscimo por cápsula da linha Fitness com creatina.

## Como subir para a Vercel

1. Crie um repositório no GitHub com esta pasta (ou arraste a pasta na Vercel via CLI `npx vercel`).
2. Na Vercel, importe o repositório escolhendo **Framework Preset: Other** (site estático — sem necessidade de comando de build).
3. Clique em **Deploy** e coloque o link gerado na bio do Instagram!
