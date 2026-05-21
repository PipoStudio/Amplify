// /js/animations.js
gsap.registerPlugin(ScrollTrigger);

// Función para animaciones globales
const initAnimations = () => {
    // Títulos de proyectos: entrada elegante
    gsap.utils.toArray(".project-title").forEach(title => {
        gsap.from(title, {
            y: 50,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out",
            scrollTrigger: {
                trigger: title,
                start: "top 85%"
            }
        });
    });

    // Imágenes: efecto de aparición en cascada
    gsap.from(".img-container", {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".editorial-grid",
            start: "top 75%"
        }
    });
};

document.addEventListener("DOMContentLoaded", initAnimations);