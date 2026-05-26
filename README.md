# Claude Playground

Interfaz web para experimentar con los parámetros del modelo Claude.

## Variables disponibles
- **Modelo**: Sonnet, Opus, Haiku
- **Temperatura**: 0 (preciso) → 1 (creativo)
- **Max Tokens**: 100 → 4096
- **System Prompt**: instrucciones base para el modelo
- **User Prompt**: tu mensaje

## Deploy en Vercel

1. Sube esta carpeta a GitHub
2. Importa el repo en [vercel.com](https://vercel.com)
3. Añade la variable de entorno `ANTHROPIC_API_KEY` en Vercel → Settings → Environment Variables
4. Deploy ✅

## Desarrollo local

```bash
npm install
cp .env.example .env.local
# edita .env.local con tu API key
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)
