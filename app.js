let listaDeNumerosSorteados = [];
let numeroLimiteDoJogo = 100;
let numeroSecreto = gerarUmNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if('speechSynthesis' in window){
        let utterance= new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR';
        utterance.rate = 1.2;
        window.speechSynthesis.speak(utterance);
    } else {
        console.log('web speech API não suportada neste navegador');
    }
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo número Secreto');
    exibirTextoNaTela('p', `Escolha um número entre 1 e ${numeroLimiteDoJogo}!`);
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1','Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Parabens! você descobriu o número secreto com ${tentativas} 
        ${palavraTentativa}!`;
        exibirTextoNaTela('p',mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if(chute > numeroSecreto){
            exibirTextoNaTela('p','O número é menor');
        } else{
            exibirTextoNaTela('p','O número é maior');
        }
        tentativas++;
        limparCampo();
    }
}

function gerarUmNumeroAleatorio() {
       let numeroEscolhido = parseInt(Math.random() * numeroLimiteDoJogo + 1);
       let quantidadeDeElementoNaLista = listaDeNumerosSorteados.length;

       if(quantidadeDeElementoNaLista == numeroLimiteDoJogo){
        listaDeNumerosSorteados = [];
       }

       if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarUmNumeroAleatorio();
       } else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
       }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarUmNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}
