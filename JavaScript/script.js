let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')

let items = document.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicators')
let dots = indicator.querySelectorAll('ul li')
let list = container.querySelector('.list')

let active = 0
let firstPosition = 0
let lastPosition = items.length - 1

function updateSlider(direction) {
    let itemOld = container.querySelector(".list .item.active")
    let itemNew = items[active]

    // 1. Prepara o novo carro no lado de entrada SEM animação
    itemNew.classList.remove('animating')
    itemNew.style.transform = `translateX(${100 * direction}vw)`
    
    // Força o navegador a aplicar a posição inicial antes de animar
    void itemNew.offsetWidth

    // 2. Anima o carro antigo saindo para o lado oposto
    itemOld.classList.add('animating')
    itemOld.style.transform = `translateX(${-100 * direction}vw)`
    itemOld.classList.remove('active')

    // 3. Anima o carro novo entrando para o centro
    itemNew.classList.add('animating')
    itemNew.style.transform = '' // Volta a obedecer o CSS (.active = 0)
    itemNew.classList.add('active')

    // Atualiza bolinhas e número
    let dotsOld = indicator.querySelector("ul li.active")
    dotsOld.classList.remove('active')
    dots[active].classList.add('active')

    indicator.querySelector(".number").innerHTML = '0' + (active + 1)
}

nextButton.onclick = () => {
    list.style.setProperty('--calculation', -1) // Invertido
    active = active + 1 > lastPosition ? 0 : active + 1
    updateSlider(-1) // Invertido
}

prevButton.onclick = () => {
    list.style.setProperty('--calculation', 1) // Invertido
    active = active - 1 < firstPosition ? lastPosition : active - 1
    updateSlider(1) // Invertido
}
