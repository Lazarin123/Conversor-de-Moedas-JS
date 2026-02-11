async function converterMoeda() {
    const valorInput = document.getElementById('valor').value;
    const moedaDestino = document.getElementById('moedaDestino').value;
    const campoResultado = document.getElementById('resultado');

    if (valorInput === "" || valorInput <= 0) {
        campoResultado.innerText = "⚠️ Digite um valor válido!";
        campoResultado.style.color = "red";
        return;
    }

    campoResultado.innerText = "Buscando cotação...";
    campoResultado.style.color = "#2a5298";

    try {
        const response = await fetch(`https://economia.awesomeapi.com.br/json/last/BRL-${moedaDestino}`);
        const data = await response.json();
        
        const chave = `BRL${moedaDestino}`;
        const cotacao = data[chave].bid;
        const valorConvertido = valorInput * cotacao;

        const formatador = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: moedaDestino,
        });

        campoResultado.innerText = `${formatador.format(valorConvertido)}`;
        campoResultado.style.color = "#28a745";

    } catch (error) {
        console.error("Erro na API:", error);
        campoResultado.innerText = "❌ Erro ao conectar com a API.";
        campoResultado.style.color = "red";
    }
}

document.getElementById('btnConverter').addEventListener('click', converterMoeda);