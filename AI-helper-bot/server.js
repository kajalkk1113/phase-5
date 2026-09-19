import express from "express"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai"

dotenv.config()

const app = express()

app.use(express.json())
app.use(express.static('public'))

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

async function generateAi(prompt) {
    const response =await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt
    })
    return response.text
}

app.get('/joke',async (req,res)=>{
    try {
        const joke =await generateAi("Tell me one short,funny and family-freindly joke.Return only the joke.")

        res.json({
            success:true,
            type:"joke",
            content:joke
        })

    } catch (error) {
        console.log(error.message);
        
        res.status(500).json({
            success:false,
            error:"failed to generate joke"
        })
    }
})


app.get('/motivation', async(req,res)=>{
    try {
        const motivation = await generateAi("Tell me one short and inspiring motivational quote.Return only motivation")

        res.json({
            success:true,
            type:"motivation",
            content:motivation
        })
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success:false,
            error:"failed to generate motivation"
        })
        
    }
})

app.get('/tip-of-the-day', async(req,res)=>{
    try {
        const tip = await generateAi("Give me one useful and practical tip for everyday life. Keep it short and simple. Return only the tip")

        res.json({
            success:true,
            type:"tip-of-the-day",
            content:tip
        })
    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            success:false,
            error:"failed to generate tip"
        })
        
    }
})


app.listen(3000,()=>{
    console.log("server start");
    
})