
const API_URL = "https://ai-helper-bot-pqrs.onrender.com";

async function getHelp(type) {
    const result = document.getElementById("result");
    result.innerText = "Thinking...";

    try {
        const response = await fetch(`${API_URL}/${type}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        result.textContent = data.content;

    } catch (error) {
        console.log(error);
        result.innerText = "Something went wrong. Please try again.";
    }
}
