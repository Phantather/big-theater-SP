window.addEventListener('DOMContentLoaded', () => {
    initMenu()
    initPhoneMask()
    initPageUp()
    initAnimations()
})

function initMenu() {
    const menu = document.querySelector('.menu')
    const hamburger = document.querySelector('.hamburger')

    const setOpen = isOpen => {
        hamburger.classList.toggle('hamburger_active', isOpen)
        menu.classList.toggle('menu_active', isOpen)
        hamburger.setAttribute('aria-expanded', String(isOpen))
    }

    hamburger.addEventListener('click', () => {
        setOpen(!menu.classList.contains('menu_active'))
    })
    menu.querySelectorAll('.menu__link').forEach(link => {
        link.addEventListener('click', () => setOpen(false))
    })
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') setOpen(false)
    })
}

// Приводит российский номер к виду +7 (999) 999-99-99
function formatPhone(value) {
    // Иностранные номера (+ и не 7) не переформатируем
    if (/^\s*\+\s*[^7\s]/.test(value)) return value.replace(/[^\d+()\s-]/g, '')

    let digits = value.replace(/\D/g, '')
    if (!digits) return value.trim().startsWith('+') ? '+' : ''
    if (digits[0] === '8') digits = '7' + digits.slice(1)
    if (digits[0] !== '7') digits = '7' + digits

    const [, code, first, second, third] = digits.match(/^7(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/)
    let result = '+7'
    if (code) result += ` (${code}`
    if (first) result += `) ${first}`
    if (second) result += `-${second}`
    if (third) result += `-${third}`
    return result
}

function initPhoneMask() {
    const phone = document.querySelector('#phone__number')

    phone.addEventListener('input', event => {
        // Не мешаем стирать и править номер в середине
        const isDeleting = (event.inputType || '').startsWith('delete')
        if (isDeleting || phone.selectionStart !== phone.value.length) return
        phone.value = formatPhone(phone.value)
    })
    phone.addEventListener('blur', () => {
        phone.value = formatPhone(phone.value)
    })
}

function initPageUp() {
    const pageUp = document.querySelector('.pageup')
    const update = () => pageUp.classList.toggle('pageup_active', window.scrollY > 500)

    window.addEventListener('scroll', update, { passive: true })
    update()
}

function initAnimations() {
    // WOW скрывает блоки до прокрутки, поэтому без анимаций его не запускаем
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.WOW) new WOW().init()
}
