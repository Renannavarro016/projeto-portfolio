document.documentElement.classList.remove('no-js');

const botao = document.getElementById('botao-tema');
const body = document.body;

// Persistência do tema
const temasalvo = localStorage.getItem('tema');
temaEscuro(temasalvo === 'escuro');

// Função para alternar entre tema claro e escuro
function temaEscuro(tipo) {
  if (tipo == true) {
    body.classList.add('escuro');
    botao.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    body.classList.remove('escuro');
    botao.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

botao.addEventListener('click', () => {
  const isescuro = body.classList.toggle('escuro');
  temaEscuro(isescuro);
  localStorage.setItem('tema', isescuro ? 'escuro' : 'claro');
});


// Scroll suave para links de navegação
const navLinks = document.querySelectorAll('#menu ul a.link');

navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


// Efeito de digitação
const textos = [
  "Renan Navarro",
  "Front-End Developer",
  "UI Designer",
  "Web Developer"
];

let contadorTexto = 0;
let contadorLetra = 0;

const typing = document.getElementById("typing");

function escrever() {
  if (contadorLetra < textos[contadorTexto].length) {
    typing.innerHTML += textos[contadorTexto].charAt(contadorLetra);

    contadorLetra++;

    setTimeout(escrever, 170);
  } else {
    setTimeout(apagar, 1500);
  }
}

function apagar() {
  if (contadorLetra > 0) {
    typing.innerHTML = textos[contadorTexto].substring(0, contadorLetra - 1);

    contadorLetra--;

    setTimeout(apagar, 50);
  } else {
    contadorTexto++;

    if (contadorTexto >= textos.length) {
      contadorTexto = 0;
    }

    setTimeout(escrever, 300);
  }
}

escrever();


// =========================
// SCROLL REVEAL
// =========================

const elementosReveal = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.06
});

elementosReveal.forEach(elemento => {
    observer.observe(elemento);
});