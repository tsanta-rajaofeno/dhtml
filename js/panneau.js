const main = document.querySelector('main')

let rotation = setInterval(Next, 5000)

function Next(){
  let section = document.getElementsByTagName('section')
  section[0].classList.add('shrinked')
  setTimeout(() => {
    section[0].classList.remove('shrinked')
    main.appendChild(section[0])
  }, 400)
}