// pegando elementos do DOM
const formDados = document.querySelector('#formulario');
const divResultado = document.querySelector('#resultado');

// capturando o evento de submit 
// eu nunca mudei nada, só o que precisa pro teste lógico, espero que não seja um problema na nota
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let altura = parseFloat(form_num.get('num2'))
    let peso= parseFloat(form_num.get('num1'))
    
    let altura_metrica = altura / 100
    let imc = peso  / (altura_metrica * altura_metrica)

    if (imc <20) {
        resultado = 'Abaixo do peso'
    } else if (imc >= 20 && imc < 25) {
        resultado = 'Peso normal'
    } else if (imc >=25 && imc < 30) {
        resultado = "Excesso de peso"
    } else if (imc >= 30 && imc < 35) {
        resultado = "Obesidade"
    } else if (imc >=35) {
        resultado = "obesidade mórbida"
    }

    divResultado.innerHTML = `O seu imc é ${imc.toFixed(2)} e a sua é: ${resultado}`
})
