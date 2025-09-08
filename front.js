function Inicio() {
    let name= window.prompt('Qual é o seu nome?')
    let res = window.document.getElementById('resultado')
    res.innerHTML = `<p>Olá, <stong>${nome}</strong>! É um grande prazer te conhecer! &#x1F596;`
}
    
function Inicio2() {
 let nome = window.prompt('Qual é o seu nome?')
 window.alert(`Olá, %{nome}! E um prazer te conhecer`)
}

function media() {
    let aluno = window.prompt(`Qual é o do aluno?`)
    let nota1 = Number(window.prompt (`Qual é a primeira nota dele(a)?`))
    let nota2 = Number(window.prompt (`Qual é a segunda nota dele(a)?`))
    let nota3 = Number(window.prompt (`Qual é a terceira nota dele(a)?`))
    let media = (nota1+nota2+nota3)/3

    let final = document.getElementById('jogarnohtml')
    final.innerHTML = `<p>Calculando a media final de <mark>${aluno}</mark> As notas obtivas foram <mark>
     ${nota1}, ${nota2} e ${nota3}</mark> A média final será <mark>${media.toFixed(1)}</mark></p>`
}
function trocarcores(){
    let listadecores = ['green','blue','white','orange','gray','red','pink'];
    document.body.style.backgroundColor=listadecores[Math.floor(7*Math.random())];
}
