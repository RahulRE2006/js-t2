const image = document.querySelector('#image')
let imageActive = false
image.addEventListener('click', () => {
    if (imageActive==false){
            image.classList.add('borde-rojo')
            imageActive = true
    }
    else
    {
            image.classList.remove('borde-rojo')
            imageActive=false
    }
})