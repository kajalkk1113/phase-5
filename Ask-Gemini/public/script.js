async function askGemini() {
    const question = document.getElementById("question").value
    const answer = document.getElementById("answer")

    if(!question){
        answer.innerText = "Please enter a question";
        return;
    }

    answer.innerText = "Thinking..."

    try {
        const response = await fetch("https://ask-ai-api-w7e2.onrender.com/ask",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                question:question
            })
        })
        const data = await response.json()

        if(data.error){
            answer.innerText = data.error;
            return
        }
        answer.innerText = data.answer
    } catch (error) {
        answer.innerText = "Unable to Connect a server";
        console.log(error);
        
    }
}