// Selecionar os elementos do HTML
const letter = document.getElementById('letter');
const btnContainer = document.getElementById('btn-container');
const yesButton = document.getElementById('yes-button');
const noButton = document.getElementById('no-button');
const pergunta = document.getElementById('pergunta');
const pedido = document.getElementById('pedido');
let imagem = document.getElementById('imagem');
let imagem1 = document.getElementById('imagem1')
let contagem = 0;

yesButton.addEventListener('click', () => {
    letter.classList.add('open'); 
    btnContainer.style.display = 'none'; 
    pergunta.style.display = 'none';
    pedido.style.display = 'none';
    imagem.style.display = 'none';
    imagem1.classList.add('aparecer'); 
});

noButton.addEventListener('mouseover', () => {
    contagem++;
    if (contagem === 1) {
        imagem.src = "imagem2.png"
    }
    if (contagem === 2) {
        imagem.src = "imagem3.png"
    }
    if (contagem === 3) {
        imagem.src = "imagem4.png"
    }
    if (contagem === 4) {
        imagem.src = "imagem5.png"
    }
    if (contagem === 5) {
        imagem.src = "imagem6.png"
    }
    if (contagem === 6) {
        imagem.src = "imagem7.png"
    }
    if (contagem === 7) {
        imagem.src = "imagem8.png"
    }
    if (contagem === 8) {
        imagem.src = "imagem9.png"
    }
    if (contagem === 9) {
        imagem.src = "imagem10.png"
    }
    if (contagem === 10) {
        imagem.src = "imagem11.png"
    }
    if (contagem === 11) {
        imagem.src = "imagem12.png"
        noButton.classList.add('apagar'); 
        return;
    }


    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 45);
 
    
    noButton.style.position = 'fixed';
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
});