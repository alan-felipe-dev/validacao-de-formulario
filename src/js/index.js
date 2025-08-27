const inputs = document.querySelectorAll(".campo-preenchido");
const botaoEnviar = document.getElementById("enviar");

botaoEnviar.addEventListener("click", (e) => {
    e.preventDefault()

    inputs.forEach((input) => {
        if(input.value) {
            input.classList.add("valido")
            input.nextElementSibling.classList.remove("campo-preenchido")
        }else {
            input.classList.remove("valido")
            input.classList.add("invalido")
            input.nextElementSibling.classList.add("campo-obrigatorio")
        }
    })
})