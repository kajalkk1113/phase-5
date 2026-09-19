async function getHelp(type) {
    const result = document.getElementById('result')

    result.innerText = "Thinking..."

    try {
        const response = await fetch(`${type}`)
        const data =await response.json()

        if(data.error){
            throw new Error(data.error);
        }
        result.textContent = data.content
    } catch (error) {
        console.log(error.message);
        result.innerText = "something went wrong";
    }
}