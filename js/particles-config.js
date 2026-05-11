particlesJS("particles-js", {
    particles: {
        number: {
            value: window.innerWidth < 600 ? 20 : 50, // Reduced for mobile
            density: {
                enable: true,
                value_area: 800 // Reduced for performance
            }
        },
        color: {
            value: ["#3498db", "#ffffff"]
        },
        shape: {
            type: ["circle", "star"],
            stroke: {
                width: 0
            }
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 0.5,
                opacity_min: 0.2,
                sync: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                size_min: 1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 100,
            color: "#ffffff",
            opacity: 0.3,
            width: 1
        },
        move: {
            enable: true,
            speed: 1.5,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out"
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: window.innerWidth >= 600, // Disable on mobile
                mode: ["grab", "bubble"]
            },
            onclick: {
                enable: window.innerWidth >= 600, // Disable on mobile
                mode: "push"
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 120,
                line_linked: {
                    opacity: 0.5
                }
            },
            bubble: {
                distance: 150,
                size: 5,
                duration: 2,
                opacity: 0.7
            },
            push: {
                particles_nb: 3
            }
        }
    },
    retina_detect: true,
    background: {
        image: "url('assets/images/cea-quchan-logo.png')",
        position: "center",
        repeat: "no-repeat",
        size: "100px",
        opacity: 0.2
    }
});