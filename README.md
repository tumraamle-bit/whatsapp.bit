
# Julia WhatsApp GPT Bot (Node.js + Twilio)

Twilio WhatsApp Sandbox + OpenAI GPT kullanarak Julia karakterini WhatsApp'ta konuşturur.

## 1) Hesaplar
- OpenAI API Key al: https://platform.openai.com/account/api-keys
- Twilio WhatsApp Sandbox etkinleştir

## 2) .env
.env.example dosyasını kopyala, `.env` yap ve doldur:
```
OPENAI_API_KEY=sk-xxxxx
OPENAI_MODEL=gpt-5
ALLOWED_SENDER=whatsapp:+90XXXXXXXXXX
JULIA_SYSTEM_PROMPT=
```

## 3) Lokal Çalıştırma
```
npm install
npm start
```
Ngrok ile tünel aç → URL'yi Twilio Sandbox **When a message comes in** alanına gir.

## 4) Render Deploy
- Yeni Web Service → GitHub repo
- Build Command: `npm install`
- Start Command: `npm start`
- Env Vars'a `.env` değerlerini ekle
- Deploy et, oluşan URL'yi Twilio WhatsApp Sandbox'a yaz:  
  `POST https://<your-render-app>.onrender.com/whatsapp`

## 5) Test
WhatsApp'tan Sandbox numarasına mesaj gönder → Julia cevap verecek 🎉
