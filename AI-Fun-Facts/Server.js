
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

// Home route
app.get("/", (req, res) => {
    res.send("AI Fun Facts API is running!");
});

// Generate Fun Fact
app.post("/fun-fact", async (req, res) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Give one short random fact."
        });

        res.json({
            fact: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error.message);

        res.status(500).json({
            error: "Something went wrong"
        });
    }
});

// Render port
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Fun Facts running on port ${PORT}`);
});
