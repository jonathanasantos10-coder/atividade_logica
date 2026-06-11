// pegando elementos do DOM
const formDados = document.querySelector('#formulario');
const divResultado = document.querySelector('#resultado');

// capturando o evento de submit 
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let largura = parseFloat(form_num.get('num1'))
    let altura = parseFloat(form_num.get('num2'))
    const rendimento = 2
 
    let area = largura * altura
    let tinta_necessaria = area / rendimento
    let area_total = area 
    let tinta_totlal = tinta_necessaria

     divResultado.innerHTML = `A área a ser pintada é: ${area_total.toFixed(2)} m² <br> A quantidade de tinta necessária é: ${tinta_totlal.toFixed(2)} litros`
})
