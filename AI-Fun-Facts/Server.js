import express from "express"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai"

dotenv.config()


const app = express()

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

app.use(express.json())
app.use(express.static("public"))

app.post("/fun-fact",async (req,res)=>{
   try {
     const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Give one short random fact."
});

    const data = response.text;

    res.json({
        fact:data
    })
   } catch (error) {
    console.log(error.message);
    res.status(500).json({
            error: "Something went wrong",
            message: error.message
        });
   }
})

app.listen(3000,()=>{
    console.log("server started");
    
})