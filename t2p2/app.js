const cat = document.querySelector('#cat')
const panda = document.querySelector('#panda')
const penguin = document.querySelector('#penguin')
const text = document.querySelector('#text')
const verificar = document.querySelector('#verificar')

verificar.addEventListener('click' , () => {
    let suma = 0;
    suma = parseInt(cat.value) + parseInt(panda.value) + parseInt(penguin.value);
    if (suma <= 10) {
        text.textContent = `usted lleva ${suma} stikers`;
    }
    else if(suma >10){
        text.textContent = 'usted lleva muchos stikers'
    }
})