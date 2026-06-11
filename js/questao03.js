// pegando elementos do DOM
const formDados = document.querySelector('#formulario');
const divResultado = document.querySelector('#resultado');

// capturando o evento de submit 
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const form_num = new FormData(formDados)

    let distancia = parseFloat(form_num.get('num1'))
    let consumo_kml = parseFloat(form_num.get('num2'))
    let preco_combu = parseFloat(form_num.get('num3'))
    
 
    let litros_necessarios = distancia / consumo_kml
    let valor_gasto = litros_necessarios * preco_combu

    divResultado.innerHTML = `A quantidade de combustível necessária é: ${litros_necessarios.toFixed(2)} litros O valor total a pagar é: R$ ${valor_gasto.toFixed(2)}`
})
