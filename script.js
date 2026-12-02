const campoCep = document.getElementById("campo-comentario");
const botao = document.getElementById("botao-enviar");
const divResultado = document.getElementById("resultado");

botao.addEventListener("click", async function(event) {
    event.preventDefault();

    const comentario = campoCep.value.trim();

    if (comentario === "" || comentario.toLowerCase().includes('<script>')) {
    divResultado.innerHTML = "Comentário inválido ou malicioso.";
    divResultado.style.color = "red";
    return;
}

    botao.disabled = true;
    botao.textContent = "Buscando...";
    divResultado.innerHTML = "Enviando comentario...";
    divResultado.style.color = "black";
    divResultado.style.border = "none";
        try {
        const url = 'https://api-mural-de-recados.onrender.com/comentarios';
        const resposta = await fetch(url,
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ comentario: comentario })
        });
        const dados = await resposta.json();

        if (dados.erro) {
            divResultado.innerHTML = dados.erro;
            divResultado.style.color = "red";
            divResultado.style.border = "2px solid red";
        } else {
            divResultado.innerHTML = dados.mensagem;
            divResultado.style.color = "green";
            divResultado.style.border = "2px solid green";
        }
    } catch (erro) {
        divResultado.innerHTML = "Erro ao enviar o comentário. Tente novamente.";
        divResultado.style.color = "red";
        divResultado.style.border = "2px solid red";
    } finally {
        botao.disabled = false;
        botao.textContent = "Buscar Comentario";
    }
});
