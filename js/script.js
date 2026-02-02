function aceptarCookies() {
  const banner = document.getElementById('bannerCookies');
  if (banner) {
    banner.style.display = 'none';
    localStorage.setItem('cookies', 'true');
  }
}

window.addEventListener('load', () => {
  const banner = document.getElementById('bannerCookies');
  if (banner && localStorage.getItem('cookies') === 'true') {
    banner.style.display = 'none';
  }
});

const modoNormal = document.getElementById('modo-normal');
const modoContraste = document.getElementById('modo-contraste');
const modoDislexia = document.getElementById('modo-dislexia');

if (modoNormal && modoContraste && modoDislexia) {
  modoNormal.addEventListener('click', () => {
    document.body.classList.remove('contraste');
    document.body.classList.remove('dislexia');
  });

  modoContraste.addEventListener('click', () => {
    document.body.classList.add('contraste');
    document.body.classList.remove('dislexia');
  });

  modoDislexia.addEventListener('click', () => {
    document.body.classList.add('dislexia');
    document.body.classList.remove('contraste');
  });
}

/* Activar clase para contraste y dislexia */
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.innerHTML = `
    body.contraste {
      background: #000 !important;
      color: #fff !important;
    }
    body.contraste .navbar {
      background: #111 !important;
    }
    body.dislexia {
      font-family: 'OpenDyslexic', sans-serif !important;
    }
  `;
  document.head.appendChild(style);
});
