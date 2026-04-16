
const form = document.querySelector("form");


const inputs = document.querySelectorAll("input, select");

inputs.forEach(input => {
    input.addEventListener("input", () => {
        if (input.checkValidity()) {
            input.style.borderColor = "green";
        } else {
            input.style.borderColor = "red";
        }
    });
});


function validarHobbies() {
    const hobbies = document.querySelectorAll('input[name="hobbies"]:checked');
    return hobbies.length > 0;
}

const textarea = document.getElementById("comentarios");

const contador = document.createElement("div");
contador.style.fontSize = "12px";
contador.style.textAlign = "right";
textarea.parentNode.appendChild(contador);

textarea.addEventListener("input", () => {
    contador.textContent = textarea.value.length + " caracteres";
});

form.addEventListener("submit", function (e) {

    if (!validarHobbies()) {
        alert("Debes seleccionar al menos un hobby");
        e.preventDefault();
        return;
    }


    const confirmar = confirm("¿Seguro que deseas enviar el formulario?");

    if (!confirmar) {
        e.preventDefault();
    }
})