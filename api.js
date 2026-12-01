const btnMenu = document.getElementById('btn-menu');
const navMenu = document.getElementById('nav-menu');

btnMenu.addEventListener('click', () => {
  navMenu.classList.toggle('header__nav--activo');
});

document.querySelectorAll('.header__enlace').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    navMenu.classList.remove('header__nav--activo');
  });
});

const formLogin = document.getElementById('form-login');
const formRegistro = document.getElementById('form-registro');
const tabLogin = document.getElementById('tab-login');
const tabRegistro = document.getElementById('tab-registro');
const inputClave = document.getElementById('clave');
const mensajeLogin = document.getElementById('login-mensaje');
const btnSalir = document.getElementById('btn-salir');
const panelAdmin = document.getElementById('panel-admin');

tabLogin.addEventListener('click', () => {
  formLogin.classList.remove('oculto');
  formRegistro.classList.add('oculto');
  tabLogin.classList.add('login-tabs__btn--activo');
  tabRegistro.classList.remove('login-tabs__btn--activo');
});

tabRegistro.addEventListener('click', () => {
  formRegistro.classList.remove('oculto');
  formLogin.classList.add('oculto');
  tabRegistro.classList.add('login-tabs__btn--activo');
  tabLogin.classList.remove('login-tabs__btn--activo');
});

document.getElementById('btn-ver-clave').addEventListener('click', () => {
  inputClave.type = inputClave.type === 'password' ? 'text' : 'password';
});

document.getElementById('btn-olvide').addEventListener('click', () => {
  const correo = prompt('Escribe tu correo electrónico para recuperar tu contraseña:');
  if (correo) alert(`Se envió un enlace de recuperación a ${correo}`);
});

formRegistro.addEventListener('submit', (e) => {
  e.preventDefault();
  const nuevoUsuario = {
    username: document.getElementById('reg-usuario').value,
    email: document.getElementById('reg-correo').value,
    password: document.getElementById('reg-clave').value
  };

  const lista = JSON.parse(localStorage.getItem('usuariosVet')) || [];
  lista.push(nuevoUsuario);
  localStorage.setItem('usuariosVet', JSON.stringify(lista));

  formRegistro.reset();
  tabLogin.click();
  mensajeLogin.textContent = `Cuenta creada para ${nuevoUsuario.username}. ¡Ya puedes ingresar!`;
  mensajeLogin.className = 'login-box__msg login-box__msg--ok';
});

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('usuario').value;
  const password = document.getElementById('clave').value;

  if (username === 'admin' && password === 'admin123') {
    mensajeLogin.textContent = 'Bienvenido, Administrador (Acceso total)';
    mensajeLogin.className = 'login-box__msg login-box__msg--ok';
    btnSalir.classList.remove('oculto');
    panelAdmin.classList.remove('oculto');
    mostrarCitas();
    return;
  }

  const guardados = JSON.parse(localStorage.getItem('usuariosVet')) || [];
  const cliente = guardados.find((u) => (u.username === username || u.email === username) && u.password === password);

  if (cliente) {
    mensajeLogin.textContent = `Bienvenido, ${cliente.username} (Modo Cliente)`;
    mensajeLogin.className = 'login-box__msg login-box__msg--ok';
    btnSalir.classList.remove('oculto');
    panelAdmin.classList.add('oculto');
    return;
  }

  const respuesta = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const datos = await respuesta.json();

  if (respuesta.ok) {
    mensajeLogin.textContent = `Bienvenido, Dr. ${datos.firstName} (Veterinario API)`;
    mensajeLogin.className = 'login-box__msg login-box__msg--ok';
    btnSalir.classList.remove('oculto');
    panelAdmin.classList.remove('oculto');
    mostrarCitas();
  } else {
    mensajeLogin.textContent = 'Usuario o contraseña incorrectos';
    mensajeLogin.className = 'login-box__msg login-box__msg--error';
  }
});

btnSalir.addEventListener('click', () => {
  formLogin.reset();
  btnSalir.classList.add('oculto');
  panelAdmin.classList.add('oculto');
  mensajeLogin.textContent = 'Sesión cerrada • Admin: admin / admin123';
  mensajeLogin.className = 'login-box__msg';
});

const modal = document.getElementById('modal-cita');
const selectServicio = document.getElementById('cita-servicio');
const precioTexto = document.getElementById('cita-precio');
const mensajeCita = document.getElementById('cita-mensaje');

function actualizarPrecio() {
  const opcion = selectServicio.options[selectServicio.selectedIndex];
  precioTexto.textContent = `Total a pagar: Bs. ${opcion.dataset.precio}`;
}

selectServicio.addEventListener('change', actualizarPrecio);

document.querySelectorAll('.btn-agendar').forEach((boton) => {
  boton.addEventListener('click', () => {
    selectServicio.value = boton.dataset.servicio;
    actualizarPrecio();
    mensajeCita.textContent = '';
    modal.classList.add('modal--activo');
  });
});

document.getElementById('cerrar-modal').addEventListener('click', () => {
  modal.classList.remove('modal--activo');
});

document.getElementById('form-cita').addEventListener('submit', (e) => {
  e.preventDefault();
  const nuevaCita = {
    id: Date.now(),
    perro: document.getElementById('cita-mascota').value,
    raza: document.getElementById('cita-raza').value,
    dueno: document.getElementById('cita-dueno').value,
    telefono: document.getElementById('cita-telefono').value,
    servicio: selectServicio.value,
    fecha: document.getElementById('cita-fecha').value,
    pago: document.getElementById('cita-pago').value,
    monto: selectServicio.options[selectServicio.selectedIndex].dataset.precio,
    estado: 'Pendiente'
  };

  const citas = obtenerCitas();
  citas.unshift(nuevaCita);
  localStorage.setItem('citasVet', JSON.stringify(citas));

  mensajeCita.textContent = `✅ Registrado: ${nuevaCita.perro} • ${nuevaCita.servicio} • Pago: ${nuevaCita.pago} (Bs. ${nuevaCita.monto})`;
  mensajeCita.className = 'login-box__msg login-box__msg--ok';
  e.target.reset();
  actualizarPrecio();
  mostrarCitas();
});

const tablaCitas = document.getElementById('tabla-citas');
const contadorPendientes = document.getElementById('contador-pendientes');

function obtenerCitas() {
  const guardadas = localStorage.getItem('citasVet');
  if (guardadas) return JSON.parse(guardadas);
  const ejemplo = [{
    id: 1, perro: 'Max', raza: 'Golden Retriever', dueno: 'Carlos Quispe',
    telefono: '71544321', servicio: 'Baño y Peluquería', fecha: '2026-12-05',
    pago: 'QR Simple (Bs.)', monto: '100', estado: 'Pendiente'
  }];
  localStorage.setItem('citasVet', JSON.stringify(ejemplo));
  return ejemplo;
}

function mostrarCitas() {
  const citas = obtenerCitas();
  const pendientes = citas.filter((c) => c.estado === 'Pendiente').length;
  contadorPendientes.textContent = `Pendientes: ${pendientes}`;

  tablaCitas.innerHTML = citas.map((c) => `
    <tr>
      <td><strong>${c.perro}</strong><br><small>${c.raza}</small></td>
      <td>${c.dueno}<br><small>📞 ${c.telefono}</small></td>
      <td>${c.servicio}</td>
      <td>${c.fecha}</td>
      <td><strong>Bs. ${c.monto}</strong><br><small>${c.pago}</small></td>
      <td><span class="estado-badge ${c.estado === 'Pendiente' ? 'estado-badge--pendiente' : 'estado-badge--atendido'}">${c.estado}</span></td>
      <td>
        ${c.estado === 'Pendiente' ? `<button type="button" class="btn-mini btn-mini--ok" onclick="atenderCita(${c.id})">✓ Atender</button>` : ''}
        <button type="button" class="btn-mini btn-mini--del" onclick="eliminarCita(${c.id})">✕</button>
      </td>
    </tr>
  `).join('');
}

function atenderCita(id) {
  const citas = obtenerCitas().map((c) => c.id === id ? { ...c, estado: 'Atendido' } : c);
  localStorage.setItem('citasVet', JSON.stringify(citas));
  mostrarCitas();
}

function eliminarCita(id) {
  const citas = obtenerCitas().filter((c) => c.id !== id);
  localStorage.setItem('citasVet', JSON.stringify(citas));
  mostrarCitas();
}