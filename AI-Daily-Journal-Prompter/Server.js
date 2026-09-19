import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.use(express.json());
app.use(express.static("public"));

app.post("/journal-prompt", async (req, res) => {
    try {
        const { mood } = req.body;

        console.log("Mood:", mood);

        if (!mood) {
            return res.status(400).json({
                error: "Mood is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Write a short, encouraging journal prompt for someone feeling ${mood}.`
        });

        const prompt = response.text;

        res.json({
            mood: mood,
            prompt: prompt
        });

    } catch (error) {
        console.log("Gemini Error:", error);

        res.status(500).json({
            error: "Something went wrong",
            message: error.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server started on http://localhost:3000");
});