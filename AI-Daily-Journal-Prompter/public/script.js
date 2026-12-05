async function getJournalPrompt() {
            const mood = document.getElementById("mood").value;
            document.getElementById('result').classList.add('loaded');

            if(!mood){
                result.innerText="please select your mood"
            }

            result.innerText = "Generating prompt..."

            try {
                const response = await fetch("https://ai-journal-api-79ai.onrender.com/journal-prompt", {
                    method: "POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    mood:mood
                })
            })

            const data = await response.json()

            if (data.error){
                result.innerText = data.error
                return;
            }
            result.innerText = data.prompt;
            } catch (error) {
                result.innerText = "something went wrong"
                console.log(error);
                
            }
        }