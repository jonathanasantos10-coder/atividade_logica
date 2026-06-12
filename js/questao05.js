// pegando elementos do DOM
const formDados = document.querySelector('#formulario');
const divResultado = document.querySelector('#resultado');

// capturando o evento de submit 
// eu nunca mudei o corpo do html, só o que precisa pro teste lógico, espero que não seja um problema na nota
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let lado1 = parseFloat(form_num.get('num1'))
    let lado2 = parseFloat(form_num.get('num2'))
    let lado3 = parseFloat(form_num.get('num3'))
// da pra usar e ou ou pro teste lógico, isso parece excel
    if (lado1 === lado2 && lado2 === lado3) {
        resultado = 'equilátero'
    } else if (lado1 === lado2 || lado2 === lado3 || lado1 === lado3) {
        resultado = 'isócele'
    } else {
        resultado = 'escaleno'
    }

    divResultado.innerHTML = `O triângulo é: ${resultado}`
})
