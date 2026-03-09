let preco = Number(prompt("Preço do produto R$:"));

let desconto = preco * 0.10;
let valorVista = preco - desconto;
let parcela = preco / 3;

alert("Preço R$: " + preco.toFixed(2) +
      "\nÀ Vista R$: " + valorVista.toFixed(2) +
      "\nOu 3x de R$: " + parcela.toFixed(2));