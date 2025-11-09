const darkParticlesConfig = {
    "particles": {
        "number": { "value": 120, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#ffffff" }, 
        "shape": { "type": "circle", "stroke": { "width": 0, "color": "#000000" } },
        "opacity": { "value": 0.9, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
        "size": { "value": 3, "random": true, "anim": { "enable": false, "speed": 4, "size_min": 0.3, "sync": false } },
        "line_linked": { "enable": false },
        "move": { "enable": true, "speed": 1.2, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
        "modes": { "grab": { "distance": 400, "line_linked": { "opacity": 1 } }, "bubble": { "distance": 250, "size": 0, "duration": 2, "opacity": 0, "speed": 3 }, "repulse": { "distance": 120, "duration": 0.4 }, "push": { "particles_nb": 4 }, "remove": { "particles_nb": 2 } }
    },
    "retina_detect": true
};


const lightParticlesConfig = {
    ...darkParticlesConfig,
    "particles": {
        ...darkParticlesConfig.particles,
        "color": { "value": "#000000" } 
    }
};

particlesJS("particles-js", darkParticlesConfig);

function dark() {
    const body = document.body;
    const icon = document.querySelector("#theme-toggle i");
    
    if (body.classList.contains("dark-mode")) {
        body.classList.remove("dark-mode");
        body.classList.add("light-mode");
        icon.className = "fas fa-sun"; 
        particlesJS("particles-js", lightParticlesConfig);
    } else {
        body.classList.remove("light-mode");
        body.classList.add("dark-mode");
        icon.className = "fas fa-moon";
        particlesJS("particles-js", darkParticlesConfig);
    }
}


document.getElementById('theme-toggle').addEventListener('click', dark);

