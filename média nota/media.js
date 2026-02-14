let n1, n2, n3, media;
let opcao;
opcao = prompt("digite 1 para media de 0 a 10 ou 2 para media de 0 a 100: ");
n1 = Number(prompt("digite a primeira nota: "));
n2 = Number(prompt("digite a segunda nota: "));
n3 = Number(prompt("digite a terceira nota: "));
media = (n1 + n2 + n3) / 3;

if (opcao == 1) {
    if (media >= 0 && media <= 10) {
        console.log("a sua media e", media.toFixed(2));
        if (media >= 6) {
            console.log("aprovado");
    }
    if (media < 6) {
        console.log("reprovado");
    } 
}
else {
    console.log("o calculo e invalido, a nota deve ser entre 0 e 10", "a sua media foi", media.toFixed(2));
}
}
else if (opcao == 2) {
    if (media >= 0 && media <= 100) {
        console.log("a sua media e", media.toFixed(2));
        if (media >= 60) {
            console.log("aprovado");
        }
        if (media < 60) {
            console.log("reprovado");
        }
    }
    else {
        console.log("o calculo e invalido, a nota deve ser entre 0 e 100");
    }
} 