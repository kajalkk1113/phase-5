
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(express.json({ limit: "10kb" }));

app.use(cors({
    origin: "https://kajalkk1113.github.io"
}));

app.use(express.static("public"));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Generate AI content
async function generateAi(prompt) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
    });

    return response.text;
}

// Home route
app.get("/", (req, res) => {
    res.send("AI Helper Bot API is running!");
});

// Joke
app.get("/joke", async (req, res) => {
    try {
        const joke = await generateAi(
            "Tell me one short, funny and family-friendly joke. Return only the joke."
        );

        res.json({
            success: true,
            type: "joke",
            content: joke
        });

    } catch (error) {
        console.error("Joke Error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to generate joke"
        });
    }
});

// Motivation
app.get("/motivation", async (req, res) => {
    try {
        const motivation = await generateAi(
            "Tell me one short and inspiring motivational quote. Return only motivation."
        );

        res.json({
            success: true,
            type: "motivation",
            content: motivation
        });

    } catch (error) {
        console.error("Motivation Error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to generate motivation"
        });
    }
});

// Tip of the day
app.get("/tip-of-the-day", async (req, res) => {
    try {
        const tip = await generateAi(
            "Give me one useful and practical tip for everyday life. Keep it short and simple. Return only the tip."
        );

        res.json({
            success: true,
            type: "tip-of-the-day",
            content: tip
        });

    } catch (error) {
        console.error("Tip Error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to generate tip"
        });
    }
});

// Render PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Helper Bot running on port ${PORT}`);
});
