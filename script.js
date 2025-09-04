//Variaveis Globais
let nomes = [];
let notas = [];

let nota_maior = 0;
let nota_menor = Infinity;
let soma = 0;
//Aqui eu aprendir que não pode colocar o nome da variavel igual da função!
function adicionar(){
    let nome = document.getElementById('nomes').value
    let nota = Number(document.getElementById('nota').value);
    nomes.push(nome)
    notas.push(nota)
    alert(`A nota do estudante ${nome} foi adicionada!`)
    document.getElementById('nomes').value = "";
    document.getElementById('nota').value = "";
}

function maior(){
    nota_maior = 0; 
    for(let i=0; i<notas.length; i++){
        if(notas[i] > nota_maior){
            nota_maior = notas[i];
        }
    }
    alert(`A maior nota encontrada foi ${nota_maior}`);
}
function menor(){
   if(notas.length==0){
    alert("Nenhuma nota adicionada!")
    return
   }
   nota_menor = notas[0];
   for(let i =0; i<notas.length;i++){
    if(notas[i]<nota_menor){
        nota_menor =notas[i]
    }
   }
   alert(`A menor nota encontrada foi ${nota_menor}`)
}
function media(){
    soma = 0;
    for(let i =0; i<notas.length;i++){
        soma+=notas[i]
    }
    alert("A media das notas e igual a "+ soma/notas.length)
}