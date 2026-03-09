let valorConta = Number(prompt("Valor da Conta R$:"));
let numeroClientes = Number(prompt("Número de Clientes:"));

let valorCliente = valorConta / numeroClientes;

alert("Valor da Conta R$: " + valorConta.toFixed(2) +
      "\nNúmero de Clientes: " + numeroClientes +
      "\nValor por cliente R$: " + valorCliente.toFixed(2));