import Busboy from "busboy";

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.OWNER_CHAT_ID;
  if (!token || !chatId) return res.status(500).json({ error: "Сервер не налаштований." });

  try {
    const bb = Busboy({ headers: req.headers, limits: { files: 1, fileSize: 8 * 1024 * 1024 } });
    let photo = null;
    const chunks = [];
    await new Promise((resolve, reject) => {
      bb.on("file", (name, file) => {
        if (name !== "photo") { file.resume(); return; }
        photo = true;
        file.on("data", chunk => chunks.push(chunk));
        file.on("limit", () => reject(new Error("Файл завеликий (максимум 8 МБ).")));
      });
      bb.on("error", reject);
      bb.on("finish", resolve);
      req.pipe(bb);
    });
    if (!photo || !chunks.length) return res.status(400).json({ error: "Фото не знайдено." });

    const form = new FormData();
    form.append("chat_id", chatId);
    form.append("caption", "Фото надіслано зі сторінки після підтвердження користувача.");
    form.append("photo", new Blob([Buffer.concat(chunks)], { type: "image/jpeg" }), "photo.jpg");

    const tg = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: "POST", body: form });
    const result = await tg.json();
    if (!tg.ok || !result.ok) return res.status(502).json({ error: "Telegram не прийняв фото." });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message || "Помилка обробки фото." });
  }
}
