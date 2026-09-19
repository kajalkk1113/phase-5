import express from "express"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai"

dotenv.config()

const app = express()
app.use(express.json({
    limit:"10kb"
}))
app.use(express.static("public"))

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
});


app.post("/ask",async(req,res)=>{
    try {
        const {question} = req.body

        if(!question){
            return res.status(500).json({
                error:"Question is required"
            })
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
contents: `Give me a short and simple answer with real life example to this question:

${question}` })

        res.json({
            answer:response.text
        })
    } catch (error) {
        console.log(error);

        res.status(500).json({
            error:"Unable to get an answer from Gemini"
        })
    }
})

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
    
})