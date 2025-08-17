const inputPass = document.querySelector('#inp_password')
const PsswdLength = document.querySelector('#passwd_length')
const spanLength = document.querySelector('.ntam')
const btnPass = document.querySelector('#GenPass')

// Copyright 2025 Igor Eliseo.

const incNum = document.querySelector('#incNumbers')
const incSymbols = document.querySelector('#incSymbols')
const incLet = document.querySelector('#incLetters')

PsswdLength.value = 20
spanLength.innerText = 20

PsswdLength.addEventListener('input', function(e) {
    spanLength.innerText = e.target.value
    PsswdLength.value = e.target.value
})

function gerarSenha(tamanho, numbers, symbols){

    const CaracteresEspeciais = "!@#$%^&*()-_=+[]{}|;:,.<>?`"
    const Numeros = "0123456789"

    let alfabeto = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let sequencia = ''

    if(numbers == 1){
        alfabeto += Numeros;
    }

    if(symbols == 1){
        alfabeto += CaracteresEspeciais;
    }

    for(let i = 0; i < tamanho; i++){
        const indice = Math.floor(Math.random() * alfabeto.length);
        sequencia += alfabeto[indice]
    }

    return sequencia


}

btnPass.addEventListener('click', function(e) {

    e.preventDefault();
    let nums = 0
    let sym = 0
    let passwd = ''

    const tam = PsswdLength.value

    //console.log(`Tamanho: ${PsswdLength.value}`);

    if(incNum.checked){
        //console.log(`Incluir numeros selecionados.`)
        nums = 1
    }
    if(incSymbols.checked){
        //console.log(`Incluir simbolos selecionados.`)
        sym = 1
    }

    passwd = gerarSenha(tam, nums, sym);

    inputPass.value = passwd
    inputPass.focus()

})