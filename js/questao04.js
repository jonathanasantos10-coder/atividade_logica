// pegando elementos do DOM
const formDados = document.querySelector('#formulario');
const divResultado = document.querySelector('#resultado');

// capturando o evento de submit 
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let nota1 = parseFloat(form_num.get('num1'))
    let nota2 = parseFloat(form_num.get('num2'))
    let nota3 = parseFloat(form_num.get('num3'))
    
 
    let media = (nota1 + nota2 + nota3) / 3

    if (media >= 6) {
        resultado = 'Aprovado'
    } else if (media < 6) {
        resultado = 'Reprovado'
    } 

    divResultado.innerHTML = `A média do aluno é: ${media.toFixed(2)} e sua situação é: ${resultado}`
})
