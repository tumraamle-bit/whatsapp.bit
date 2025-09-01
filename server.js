
import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import twilio from 'twilio';
import OpenAI from 'openai';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: false }));

app.get('/', (_req, res) => {
  res.status(200).send('Julia WhatsApp bot is running ✅');
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

function loadSystemPrompt() {
  const envPrompt = process.env.JULIA_SYSTEM_PROMPT;
  if (envPrompt && envPrompt.trim().length > 0) return envPrompt;
  try {
    const p = path.join(__dirname, 'julia_prompt.txt');
    return fs.readFileSync(p, 'utf-8');
  } catch (e) {
    return "You are Julia Ivanova. Speak concisely, warmly, and in Turkish.";
  }
}

const SYSTEM_PROMPT = loadSystemPrompt();
const ALLOWED_SENDER = process.env.ALLOWED_SENDER || "";

async function generateReply(userText) {
  try {
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-5",
      temperature: 0.8,
      max_tokens: 400,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userText || "" }
      ]
    });
    const msg = response.choices?.[0]?.message?.content?.trim();
    return msg || "Bazen susarım. Şimdi sadece yanındayım.";
  } catch (err) {
    console.error("OpenAI error:", err?.response?.data || err.message);
    return "Şu an biraz dalgınım, sonra tekrar dener miyiz?";
  }
}

app.post('/whatsapp', async (req, res) => {
  const twiml = new twilio.twiml.MessagingResponse();

  const from = req.body.From || "";
  const body = req.body.Body || "";

  if (ALLOWED_SENDER && !from.includes(ALLOWED_SENDER)) {
    twiml.message("Şu an uygun değilim.");
    res.type('text/xml').send(twiml.toString());
    return;
  }

  const reply = await generateReply(body);
  twiml.message(reply);
  res.type('text/xml').send(twiml.toString());
});

app.listen(port, () => {
  console.log(`Julia bot listening on port ${port}`);
});
