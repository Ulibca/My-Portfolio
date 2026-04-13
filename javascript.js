
// ====================== Основной JavaScript ======================

// 1. Переключение темы (тёмная/светлая)
function initTheme() {
    const toggle = document.getElementById('theme-toggle')
    const icon = toggle.querySelector('i')
    const savedTheme = localStorage.getItem('theme')
    
    // Применяем сохранённую тему
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light')
        icon.classList.replace('fa-moon', 'fa-sun')
    }
    
    toggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('light')
        
        if (document.documentElement.classList.contains('light')) {
            icon.classList.replace('fa-moon', 'fa-sun')
            localStorage.setItem('theme', 'light')
        } else {
            icon.classList.replace('fa-sun', 'fa-moon')
            localStorage.setItem('theme', 'dark')
        }
    })
}

// 2. Бургер-меню
function initMobileMenu() {
    const burger = document.getElementById('burger')
    const mobileMenu = document.getElementById('mobile-menu')
    
    burger.addEventListener('click', () => {
        const isActive = mobileMenu.classList.contains('active')
        
        if (isActive) {
            mobileMenu.classList.remove('active')
            burger.innerHTML = `<i class="fa-solid fa-bars"></i>`
        } else {
            mobileMenu.classList.add('active')
            burger.innerHTML = `<i class="fa-solid fa-xmark"></i>`
        }
    })
    
    // Закрываем меню при клике на ссылку
    const mobileLinks = mobileMenu.querySelectorAll('a')
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active')
            burger.innerHTML = `<i class="fa-solid fa-bars"></i>`
        })
    })
}

// 3. Печатающийся текст в Hero
function typeWriter() {
    const textElement = document.getElementById('typing-text')
    const phrases = [
        "Frontend-разработчик",
        "Создаю интерфейсы",
        "Люблю анимации",
        "Пишу чистый код"
    ]
    let phraseIndex = 0
    let charIndex = 0
    let isDeleting = false
    let typingSpeed = 80
    
    function type() {
        const currentPhrase = phrases[phraseIndex]
        
        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1)
            charIndex--
            typingSpeed = 40
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex + 1)
            charIndex++
            typingSpeed = 80
        }
        
        // Переключаем режим
        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 1800 // пауза в конце строки
            isDeleting = true
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false
            phraseIndex = (phraseIndex + 1) % phrases.length
            typingSpeed = 300
        }
        
        setTimeout(type, typingSpeed)
    }
    
    type()
}

// 4. Scroll spy (подсветка активной секции)
function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-links a')
    const sections = document.querySelectorAll('section, header')
    
    window.addEventListener('scroll', () => {
        let current = ''
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop
            if (scrollY >= sectionTop - 250) {
                current = section.getAttribute('id')
            }
        })
        
        navLinks.forEach(link => {
            link.classList.remove('active')
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active')
            }
        })
    })
}

// 5. Плавное появление элементов при скролле
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in')
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible')
                // Убираем наблюдение после первого появления
                observer.unobserve(entry.target)
            }
        })
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    })
    
    fadeElements.forEach(el => observer.observe(el))
}

// 6. Кнопка «Наверх»
function initScrollToTop() {
    const scrollBtn = document.getElementById('scroll-top')
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            scrollBtn.style.display = 'flex'
        } else {
            scrollBtn.style.display = 'none'
        }
    })
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    })
}

// 7. Обработка формы контактов
function initContactForm() {
    const form = document.getElementById('contact-form')
    
    form.addEventListener('submit', (e) => {
        e.preventDefault()
        
        const name = document.getElementById('name').value
        // Имитация отправки
        const btn = form.querySelector('button')
        const originalText = btn.innerHTML
        
        btn.style.transition = 'all 0.3s'
        btn.innerHTML = `<i class="fa-solid fa-check"></i> Отправлено!`
        
        setTimeout(() => {
            alert(`Спасибо, ${name}! Ваше сообщение получено. Я свяжусь с вами в ближайшее время.`)
            form.reset()
            btn.innerHTML = originalText
        }, 1200)
    })
}

// 8. Главная инициализация
function initializePortfolio() {
    initTheme()
    initMobileMenu()
    typeWriter()
    initScrollSpy()
    initScrollAnimations()
    initScrollToTop()
    initContactForm()
    
    console.log('%c✅ Портфолио полностью загружено! Минималистичный дизайн, тёмная/светлая тема, адаптивность и анимации работают.', 'color:#00d4ff; font-family:monospace; font-size:13px')
}

// Запуск при загрузке страницы
window.addEventListener('load', initializePortfolio)
