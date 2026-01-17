const num1 = document.querySelector('#num1')
const num2 = document.querySelector('#num2')
const num3 = document.querySelector('#num3')
const text = document.querySelector('#text')
const button = document.querySelector('#comprobar')
let contra1 = 911;
let contra2 = 714;

button.addEventListener('click' , () =>{
    let contra = num1.value+ num2.value + num3.value;
    if ( contra == contra1 ){
        text.textContent = 'Contraseña 1 correcta'
    }
    else if ( contra == contra2 ){
        text.textContent = 'Contraseña 2 correcta'
    }
    else{
        text.textContent ='Contraseña incorrecta'
    }
})

