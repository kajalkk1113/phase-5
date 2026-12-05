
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

// Gemini API
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Home route
app.get("/", (req, res) => {
    res.send("AI Daily Journal API is running!");
});

// Journal Prompt
app.post("/journal-prompt", async (req, res) => {
    try {
        const { mood } = req.body;

        if (!mood || !mood.trim()) {
            return res.status(400).json({
                error: "Mood is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Write a short, encouraging journal prompt for someone feeling ${mood}.`
        });

        res.json({
            mood: mood,
            prompt: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error.message);

        res.status(500).json({
            error: "Something went wrong"
        });
    }
});

// Render PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Daily Journal running on port ${PORT}`);
});
