const result = document.getElementById("result")

async function generateFacts(){
    result.innerText = "Generating..."
    try {
        const response =await fetch("https://fun-fact-api-kcoa.onrender.com/fun-fact",{
            method:"POST",
        })

        const data = await response.json()

        if(data.error){
            result.innerText = data.error
            return;
        }
        result.innerText = data.fact
    } catch (error) {
        result.innerText = "something went wrong"
        console.log(error);
        
    }
}