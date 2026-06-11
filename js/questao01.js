// pegando elementos do DOM
const formDados = document.querySelector('#formulario');
const divResultado = document.querySelector('#resultado');

// capturando o evento de submit 
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let num1 = parseFloat(form_num.get('num1'))
    let num2 = parseFloat(form_num.get('num2'))
    let num3 = parseFloat(form_num.get('num3'))

    let media = parseFloat(num1 + num2 + num3) / 3

    divResultado.innerHTML = `A média dos números é: ${media.toFixed(2)}`

})
