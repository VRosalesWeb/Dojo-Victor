// Datos de ejemplo para los alumnos
const alumnos = [
    { nombre: "Carlos Rodríguez", grado: "Negra", ingreso: "2020-05-12" },
    { nombre: "Ana García", grado: "Marrón", ingreso: "2021-02-20" },
    { nombre: "Luis Martínez", grado: "Amarilla", ingreso: "2023-01-15" },
    { nombre: "Elena Sánchez", grado: "Blanca", ingreso: "2023-11-05" },
    { nombre: "Miguel Ángel López", grado: "Negra", ingreso: "2019-08-30" },
    { nombre: "Sofía Pérez", grado: "Marrón", ingreso: "2021-10-12" },
    { nombre: "Javier Ruiz", grado: "Amarilla", ingreso: "2022-06-25" }
];

// Datos de horarios por nivel
const schedules = {
    niños: [
        { day: "Lunes", time: "4:00 PM - 5:00 PM", level: "Principiantes" },
        { day: "Miércoles", time: "4:00 PM - 5:00 PM", level: "Principiantes" },
        { day: "Viernes", time: "4:00 PM - 5:00 PM", level: "Principiantes" },
        { day: "Sábado", time: "10:00 AM - 11:00 AM", level: "Avanzados" }
    ],
    adolescentes: [
        { day: "Lunes", time: "5:30 PM - 6:30 PM", level: "Principiantes" },
        { day: "Miércoles", time: "5:30 PM - 6:30 PM", level: "Principiantes" },
        { day: "Viernes", time: "5:30 PM - 6:30 PM", level: "Avanzados" },
        { day: "Sábado", time: "11:30 AM - 12:30 PM", level: "Competencia" }
    ],
    adultos: [
        { day: "Lunes", time: "7:00 PM - 8:30 PM", level: "Principiantes" },
        { day: "Miércoles", time: "7:00 PM - 8:30 PM", level: "Avanzados" },
        { day: "Viernes", time: "7:00 PM - 8:30 PM", level: "Principiantes" },
        { day: "Domingo", time: "9:00 AM - 10:30 AM", level: "Todos los niveles" }
    ]
};

// Función para renderizar la lista de alumnos
function renderAlumnos(lista) {
    const studentList = document.getElementById('studentList');
    studentList.innerHTML = '';

    lista.forEach((alumno, index) => {
        const row = document.createElement('tr');
        
        // Determinar clase de CSS para el color de la cinta
        const beltClass = `belt-${alumno.grado.toLowerCase()}`;
        
        row.innerHTML = `
            <td>${alumno.nombre}</td>
            <td><span class="belt ${beltClass}">Cinta ${alumno.grado}</span></td>
            <td>${alumno.ingreso}</td>
        `;
        
        // Agregar animación staggered
        row.style.animation = `fadeInRow 0.5s ease-out ${index * 0.1}s both`;
        studentList.appendChild(row);
    });
}

// Función para renderizar horarios
function renderSchedules(level) {
    const scheduleGrid = document.getElementById('scheduleGrid');
    scheduleGrid.innerHTML = '';

    const selectedSchedules = schedules[level] || schedules.niños;

    selectedSchedules.forEach((schedule, index) => {
        const card = document.createElement('div');
        card.className = 'schedule-card';
        card.style.animation = `fadeInRow 0.5s ease-out ${index * 0.1}s both`;
        
        card.innerHTML = `
            <h3>${schedule.day}</h3>
            <p><i class="fas fa-clock"></i> ${schedule.time}</p>
            <p><i class="fas fa-graduation-cap"></i> ${schedule.level}</p>
        `;
        
        scheduleGrid.appendChild(card);
    });
}

// Animación de fade in para filas
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInRow {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Carrusel de testimonios
let currentTestimonial = 0;
function showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    testimonials.forEach((card, i) => {
        card.style.display = i === index ? 'block' : 'none';
    });
}

function nextTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Inicializar la página
document.addEventListener('DOMContentLoaded', () => {
    // Renderizar tabla de alumnos
    renderAlumnos(alumnos);

    // Renderizar horarios iniciales
    renderSchedules('niños');

    // Funcionalidad de búsqueda de alumnos
    const searchInput = document.getElementById('studentSearch');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = alumnos.filter(alumno => 
            alumno.nombre.toLowerCase().includes(term) || 
            alumno.grado.toLowerCase().includes(term)
        );
        renderAlumnos(filtered);
    });

    // Funcionalidad de tabs de horarios
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase active de todos
            tabButtons.forEach(b => b.classList.remove('active'));
            // Añadir clase active al botón clickeado
            btn.classList.add('active');
            // Renderizar horarios del nivel seleccionado
            const level = btn.getAttribute('data-level');
            renderSchedules(level);
        });
    });

    // Funcionalidad del carrusel de testimonios
    showTestimonial(0);
    
    const nextBtn = document.getElementById('nextTestimonial');
    const prevBtn = document.getElementById('prevTestimonial');
    
    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

    // Manejo del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Efecto de envío
        const btn = contactForm.querySelector('.btn');
        const originalText = btn.textContent;
        btn.textContent = '¡Enviado!';
        btn.style.background = '#4caf50';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 2000);
    });

    // Observador de intersección para animaciones al scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar todos los elementos con clase fade-in-on-scroll
    document.querySelectorAll('.fade-in-on-scroll').forEach(el => {
        observer.observe(el);
    });
});

// Suavizar el scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de paralax en el scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-content');
    
    parallaxElements.forEach(el => {
        el.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
});

// Animación del logo al hacer hover
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('mouseenter', function() {
        this.style.animation = 'spin 0.6s ease-in-out';
    });
    
    logo.addEventListener('animationend', function() {
        this.style.animation = '';
    });
}

// Agregar animación de spin
const spinStyle = document.createElement('style');
spinStyle.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.1); }
        100% { transform: rotate(360deg) scale(1); }
    }
`;
document.head.appendChild(spinStyle);

// Efecto de ripple en los botones
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '0';
        ripple.style.height = '0';
        ripple.style.background = 'rgba(255,255,255,0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Agregar animación de ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        0% {
            width: 0;
            height: 0;
            opacity: 1;
        }
        100% {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
