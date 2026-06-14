const piadaContainer = document.getElementById("piada");
const obterPiada = document.getElementById("btn_piada");

obterPiada.addEventListener("click", gerarPiada);

async function gerarPiada() {
    //Chamando a API
    const resultadoPiada = await fetch("https://official-joke-api.appspot.com/random_joke",
        {
            header: {
                accept: "application/json"
            }
        }
    );

    const piada = await resultadoPiada.json();

    //Obtendo Piada Aleatoria

    piadaContainer.innerHTML = `${piada.setup} ${piada.punchline}`;
}