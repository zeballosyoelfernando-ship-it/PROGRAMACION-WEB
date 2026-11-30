// 1. INICIO DE SESIÓN CON API EXTERNA
const formLogin = document.getElementById('form-login');
const mensajeLogin = document.getElementById('login-mensaje');

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('usuario').value;
  const password = document.getElementById('clave').value;

  const respuesta = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const datos = await respuesta.json();

  if (respuesta.ok) {
    mensajeLogin.textContent = `Bienvenido, ${datos.firstName} (Acceso autorizado)`;
    mensajeLogin.className = 'login-box__msg login-box__msg--ok';
  } else {
    mensajeLogin.textContent = 'Usuario o contraseña incorrectos';
    mensajeLogin.className = 'login-box__msg login-box__msg--error';
  }
});

// 2. VENTANA DE RESERVA DE CITAS
const modal = document.getElementById('modal-cita');
const selectServicio = document.getElementById('cita-servicio');
const mensajeCita = document.getElementById('cita-mensaje');

document.querySelectorAll('.btn-agendar').forEach((boton) => {
  boton.addEventListener('click', () => {
    selectServicio.value = boton.dataset.servicio;
    mensajeCita.textContent = '';
    modal.classList.add('modal--activo');
  });
});

document.getElementById('cerrar-modal').addEventListener('click', () => {
  modal.classList.remove('modal--activo');
});

document.getElementById('form-cita').addEventListener('submit', (e) => {
  e.preventDefault();
  const mascota = document.getElementById('cita-mascota').value;
  const fecha = document.getElementById('cita-fecha').value;
  mensajeCita.textContent = `Cita confirmada para ${mascota} (${selectServicio.value}) el ${fecha}`;
  mensajeCita.className = 'login-box__msg login-box__msg--ok';
  e.target.reset();
});