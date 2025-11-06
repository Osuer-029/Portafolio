document.addEventListener('DOMContentLoaded', () => {

    // 1. Detección de Scroll para Animaciones (Intersection Observer)
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Si el elemento está visible
                entry.target.classList.add('animated');

                // Si es un skill bar, activa la animación de ancho
                if (entry.target.classList.contains('skill-item')) {
                    const skillLevel = entry.target.querySelector('.skill-level');
                    skillLevel.classList.add('loaded'); // Clase que ya tiene la transición CSS

                    // Remover observer después de la animación (opcional, pero optimiza)
                    observer.unobserve(entry.target);
                }
            } else {
                // Puedes comentar la siguiente línea si quieres que la animación solo se ejecute una vez al entrar
                // entry.target.classList.remove('animated');
            }
        });
    }, {
        threshold: 0.1, // 10% del elemento debe estar visible
        rootMargin: '0px 0px -50px 0px' // Se activa un poco antes de llegar abajo
    });

    // Observar todos los elementos con la clase 'animate-in'
    document.querySelectorAll('.animate-in').forEach(element => {
        observer.observe(element);
    });

    // Observar los contenedores de habilidades para activar la barra
    document.querySelectorAll('.skill-item').forEach(element => {
        observer.observe(element);
    });


    // 2. Funcionalidad de Formulario de Contacto
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Evita el envío por defecto

            // Aquí iría la lógica para enviar el formulario a un servidor (Backend)
            // Usando JS PURO (fetch/XMLHttpRequest)
            
            // Simulación de envío exitoso:
            alert('¡Mensaje enviado con éxito! Osuer te contactará a la brevedad posible.');
            
            // Limpiar el formulario
            this.reset();
        });
    }

    // 3. Desplazamiento Suave (ya está en CSS, pero se asegura con JS para navegadores antiguos)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    console.log("Osuer Fermín Portafolio (JS): Interacción y animaciones cargadas correctamente.");
});