
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

// Middleware
app.use(express.json({ limit: "10kb" }));

app.use(cors({
    origin: "https://kajalkk1113.github.io"
}));

app.use(express.static("public"));

// Check API key
if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is missing!");
}

// Gemini AI
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Home route
app.get("/", (req, res) => {
    res.send("Ask Gemini API is running!");
});

// Ask Gemini
app.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                error: "Question is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Give me a short and simple answer with a real-life example to this question:

${question}`
        });

        res.json({
            answer: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error.message);

        res.status(500).json({
            error: "Unable to get an answer from Gemini"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ask Gemini server running on port ${PORT}`);
});
