const english = new URLSearchParams(location.search).get('lang') === 'en'
if (english) {
  document.documentElement.lang = 'en'
  document.title = 'Maksim Gromov — Senior iOS Developer'
  document.querySelector('meta[name="description"]').content =
    'Maksim Gromov, Senior iOS Developer. Building Swift apps since 2021. Architecture, test automation and App Store releases.'
  document.querySelector('link[rel="canonical"]').href = 'https://maksimvm.github.io/?lang=en'
  document.querySelectorAll('[data-en]').forEach(node => {
    node.textContent = node.dataset.en
  })
  document.querySelectorAll('[data-label]').forEach(node => {
    node.setAttribute('aria-label', node.dataset.label)
  })
  document.querySelectorAll('.resume').forEach(link => {
    link.href = 'assets/Maksim-Gromov-iOS-EN.pdf'
  })
  document.querySelector('.language [lang="ru"]').removeAttribute('aria-current')
  document.querySelector('.language [lang="en"]').setAttribute('aria-current', 'true')
}

const menu = document.querySelector('.menu')
const nav = document.getElementById('nav')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}

menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open')
  setMenu(open)
  if (open) nav.querySelector('a').focus({ preventScroll: true })
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('.bar')) setMenu(false)
})

document.querySelectorAll('.case').forEach(card => {
  const dialog = card.querySelector('dialog')
  const more = card.querySelector('.more')
  more.setAttribute('aria-label', more.textContent + ' — ' + card.querySelector('h3').textContent)
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'close'
  close.setAttribute('aria-label', english ? 'Close' : 'Закрыть')
  close.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#close"/></svg>'
  dialog.prepend(close)
  more.addEventListener('click', () => {
    dialog.showModal()
    dialog.scrollTop = 0
  })
  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
})
document.documentElement.classList.add('interactive')
