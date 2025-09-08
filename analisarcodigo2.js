var idade = 67 //variável chamada idade 
console.log(`Você tem ${idade} anos.`)//mensagem na tela informando sua idade 67
if (idade < 16) {//condição que verifica se a idade é menor que 16
    console.log("Não vota.")//caso seja menor que 16 a pessoa não vota 
} else if (idade < 18 || idade > 65) {//verifica se a idade é menor que 18 ou maior que 65
        console.log("Voto opcional.")//mensagem informatoria que aparece na tela, como ele tem 67 é opção dele 
    } else {
        console.log("Voto obrigatório.")//mensagem informatoria que aparece na tela caso a pessoa tenha 18 até 65
    }