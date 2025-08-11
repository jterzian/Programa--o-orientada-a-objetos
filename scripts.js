class Parquimetro {
  constructor() {
    // tabela: valor => tempo (minutos)
    this.tabela = [
      { valor: 1.00, tempo: 30 },
      { valor: 1.50, tempo: 45 },
      { valor: 2.00, tempo: 60 },
      { valor: 2.50, tempo: 75 },
      { valor: 3.00, tempo: 90 },
      // Pode ampliar a tabela se quiser
    ];
  }

  calcularTempo(valorInserido) {
    if (valorInserido < 1.00) {
      return { mensagem: "Valor insuficiente" };
    }

    // Encontrar o maior valor da tabela que seja <= valorInserido
    let tempo = 0;
    let valorBase = 0;
    for (let i = this.tabela.length -1; i >= 0; i--) {
      if (valorInserido >= this.tabela[i].valor) {
        tempo = this.tabela[i].tempo;
        valorBase = this.tabela[i].valor;
        break;
      }
    }

    const troco = (valorInserido - valorBase).toFixed(2);

    return {
      tempo,
      troco,
      mensagem: `Tempo de permanência: ${tempo} minutos. Troco: R$ ${troco}`
    };
  }
}

// Código para interação com a página
document.getElementById("calcularBtn").addEventListener("click", () => {
  const valorInput = parseFloat(document.getElementById("valor").value);
  const parquimetro = new Parquimetro();
  const resultadoDiv = document.getElementById("resultado");

  const resultado = parquimetro.calcularTempo(valorInput);

  if (resultado.mensagem === "Valor insuficiente") {
    resultadoDiv.style.color = "red";
    resultadoDiv.textContent = resultado.mensagem;
  } else {
    resultadoDiv.style.color = "green";
    resultadoDiv.textContent = resultado.mensagem;
  }
});
