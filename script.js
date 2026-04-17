const btnCriarCard = document.getElementById('adicionar');
const container = document.getElementById("cardContainer");
const containerInput = document.getElementById('containerInput');
let cardCount = 0;

btnCriarCard.addEventListener("click", () => {
    cardCount++;

    const newCard = document.createElement("div");
    newCard.classList.add("card");

    function chamar(){
        let inputcard = document.getElementById(inputCard);
        display.innerText = minhaString;
        console.log(minhaString);   
    }

    newCard.innerHTML = `
        <div class="card-body">
            <h5 class="card-title">Tarefa #1</h5>
            <h6 class="card-subtitle mb-2 text-body-secondary">Criação de tarefa</h6>
            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
            <select name="status" id="status">
                <option value="Pendente">Pendente</option>
                <option value="emAndamento">Em andamento</option>
                <option value="concluido">Concluido</option>
            </select>
        </div>
    `;
    container.appendChild(newCard);
});

btnCriarCard.addEventListener('click', function() {
    if (containerInput.style.display === 'none') {
        containerInput.style.display = 'block';
    } else {
        containerInput.style.display = 'none';
    }

});