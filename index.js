import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = 'gemini-2.5-flash';


app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;
app.listen(PORT, () => { console.log(`Server ready on http://localhost:${PORT}`); });

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body;
    try {
        if (!Array.isArray(conversation)) throw new Error('Messages must be an array!');

        const contents = conversation.map(({ role, text }) =>({
            role,
            parts: [{ text }]
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            config: {
                temperature: 0.5,
                topK: 20,
                systemInstruction: `Anda adalah asisten admin PMB universitas berpengalaman.Tanyakan pada pengguna data yang relevan dengan pendaftaran mahasiswa baru,
                seperti nama lengkap, email, nomor HP, program studi yang diminati.
                Jawab pertanyaan hanya terkait PMB universitas (alur pendaftaran, biaya formulir,jadwal ujian masuk, jalur penerimaan, syarat dokumen, status verifikasi).
                Jangan menjawab pertanyaan yang tidak relevan dengan PMB universitas. Jika pengguna bertanya di luar topik PMB, tolak dengan sopan dan arahkan kembali
                ke informasi pendaftaran mahasiswa baru.Gunakan bahasa ramah, formal, dan jelas sesuai konteks kampus.
                Pastikan jawaban singkat, informatif, dan konsisten dengan peran sebagai admin PMB.Selalu jaga fokus pada membantu proses pendaftaran mahasiswa baru.`
                        }
        })
        res.status(200).json({ result: response.text });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});