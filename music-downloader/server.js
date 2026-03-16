const express = require("express");
const ytdl = require("@distube/ytdl-core");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ──────────────────────────────────────────────
// GET /api/info?url=...   → Retorna título, autor, duración, thumbnail
// ──────────────────────────────────────────────
app.get("/api/info", async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: "URL requerida" });

  try {
    if (!ytdl.validateURL(url)) {
      return res.status(400).json({ error: "URL de YouTube no válida" });
    }

    const info = await ytdl.getInfo(url);
    const details = info.videoDetails;

    res.json({
      title: details.title,
      author: details.author.name,
      duration: formatDuration(details.lengthSeconds),
      thumbnail: details.thumbnails[details.thumbnails.length - 1].url,
      videoId: details.videoId,
    });
  } catch (err) {
    console.error("Error obteniendo info:", err.message);
    res.status(500).json({ error: "No se pudo obtener la info del video. Comprueba la URL." });
  }
});

// ──────────────────────────────────────────────
// GET /api/download?url=...&format=audio|video
// ──────────────────────────────────────────────
app.get("/api/download", async (req, res) => {
  const { url, format = "audio" } = req.query;
  if (!url) return res.status(400).json({ error: "URL requerida" });

  try {
    if (!ytdl.validateURL(url)) {
      return res.status(400).json({ error: "URL de YouTube no válida" });
    }

    const info = await ytdl.getInfo(url);
    const title = info.videoDetails.title.replace(/[^\w\s-]/g, "").trim();

    if (format === "audio") {
      res.setHeader("Content-Disposition", `attachment; filename="${title}.mp3"`);
      res.setHeader("Content-Type", "audio/mpeg");

      ytdl(url, {
        filter: "audioonly",
        quality: "highestaudio",
      })
        .on("error", (err) => {
          console.error("Error descargando:", err.message);
          if (!res.headersSent) {
            res.status(500).json({ error: "Error durante la descarga" });
          }
        })
        .pipe(res);
    } else {
      res.setHeader("Content-Disposition", `attachment; filename="${title}.mp4"`);
      res.setHeader("Content-Type", "video/mp4");

      ytdl(url, {
        filter: "videoandaudio",
        quality: "highest",
      })
        .on("error", (err) => {
          console.error("Error descargando:", err.message);
          if (!res.headersSent) {
            res.status(500).json({ error: "Error durante la descarga" });
          }
        })
        .pipe(res);
    }
  } catch (err) {
    console.error("Error en descarga:", err.message);
    res.status(500).json({ error: "No se pudo iniciar la descarga." });
  }
});

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────
function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

app.listen(PORT, () => {
  console.log(`🎵 Music Downloader corriendo en puerto ${PORT}`);
});
