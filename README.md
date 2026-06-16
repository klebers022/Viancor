# VIANCOR Seguros — Landing Page

Landing page estática feita com HTML, CSS e JavaScript puro.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra:

```text
http://localhost:5173
```

Também é possível abrir o arquivo `index.html` diretamente no navegador.

## Build

```bash
npm run build
```

Os arquivos finais serão gerados na pasta `dist`.

## Deploy na Vercel

Configurações já incluídas em `vercel.json`:

- Build Command: `npm run build`
- Output Directory: `dist`

## WhatsApp

O projeto não usa `api.whatsapp.com`.

- Desktop: abre `https://web.whatsapp.com/send?...`
- Mobile: abre `https://wa.me/...`

Isso evita o bloqueio `ERR_BLOCKED_BY_RESPONSE` em previews e navegadores que bloqueiam a rota `api.whatsapp.com`.
