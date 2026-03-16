# 🎵 Music Downloader

App web para descargar audio/video de YouTube. Construida con Node.js + Express.

## Deploy en Hostinger Business (paso a paso)

### 1. Subir a GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/music-downloader.git
git push -u origin main
```

### 2. Desplegar en Hostinger
1. Entra a **hPanel → Websites → Add Website**
2. Selecciona **Node.js Apps**
3. Elige **Import Git Repository**
4. Autoriza GitHub y selecciona el repo `music-downloader`
5. Settings detectados automáticamente:
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
   - **Node version:** 18+
6. Haz clic en **Deploy** ✅

### Variables de entorno (opcional)
| Variable | Valor | Descripción |
|----------|-------|-------------|
| `PORT` | 3000 | Puerto (Hostinger lo asigna solo) |

## Uso local
```bash
npm install
npm start
# Abre: http://localhost:3000
```

## Stack
- **Backend:** Node.js + Express
- **Descarga:** @distube/ytdl-core
- **Frontend:** HTML + CSS + JS vanilla
