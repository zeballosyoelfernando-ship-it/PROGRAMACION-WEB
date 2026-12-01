// ================= 1. MENÚ HAMBURGUESA RESPONSIVO =================
const btnMenu = document.getElementById('btn-menu'); // Guarda el botón de 3 rayitas (☰) del encabezado
const navMenu = document.getElementById('nav-menu'); // Guarda la caja del menú de navegación

btnMenu.addEventListener('click', () => { // Detecta cuando tocan el botón hamburguesa en celular
  navMenu.classList.toggle('header__nav--activo'); // Si el menú está cerrado lo abre, y si está abierto lo cierra
});

document.querySelectorAll('.header__enlace').forEach((enlace) => { // Recorre cada enlace del menú
  enlace.addEventListener('click', () => { // Cuando tocan una opción del menú en celular
    navMenu.classList.remove('header__nav--activo'); // Cierra automáticamente el menú desplegable
  });
});

// ================= 2. PESTAÑAS Y OPCIONES DEL LOGIN =================
const formLogin = document.getElementById('form-login'); // Guarda el formulario de iniciar sesión
const formRegistro = document.getElementById('form-registro'); // Guarda el formulario de crear cuenta
const tabLogin = document.getElementById('tab-login'); // Guarda la pestaña "Iniciar Sesión"
const tabRegistro = document.getElementById('tab-registro'); // Guarda la pestaña "Crear Cuenta"
const inputClave = document.getElementById('clave'); // Guarda la cajita de contraseña
const mensajeLogin = document.getElementById('login-mensaje'); // Guarda el texto de aviso del login
const btnSalir = document.getElementById('btn-salir'); // Guarda el botón de cerrar sesión

tabLogin.addEventListener('click', () => { // Cuando hacen clic en la pestaña "Iniciar Sesión"
  formLogin.classList.remove('oculto'); // Muestra el formulario de login
  formRegistro.classList.add('oculto'); // Esconde el formulario de registro
  tabLogin.classList.add('login-tabs__btn--activo'); // Marca la pestaña login como activa
  tabRegistro.classList.remove('login-tabs__btn--activo'); // Quita la marca activa a registro
});

tabRegistro.addEventListener('click', () => { // Cuando hacen clic en la pestaña "Crear Cuenta"
  formRegistro.classList.remove('oculto'); // Muestra el formulario de crear cuenta
  formLogin.classList.add('oculto'); // Esconde el formulario de login
  tabRegistro.classList.add('login-tabs__btn--activo'); // Marca la pestaña registro como activa
  tabLogin.classList.remove('login-tabs__btn--activo'); // Quita la marca activa a login
});

document.getElementById('btn-ver-clave').addEventListener('click', () => { // Cuando tocan el ícono del ojito (👁️)
  inputClave.type = inputClave.type === 'password' ? 'text' : 'password'; // Cambia entre puntos ocultos y texto visible
});

document.getElementById('btn-olvide').addEventListener('click', () => { // Cuando tocan "¿Olvidaste tu clave?"
  const correo = prompt('Escribe tu correo electrónico para enviarte un enlace de recuperación:'); // Pide el correo en una ventanita
  if (correo) alert(`Se envió un código de recuperación a ${correo}`); // Si escribió algo, confirma el envío
});

// ================= 3. CREAR NUEVO USUARIO (CON CORREO) =================
formRegistro.addEventListener('submit', (e) => { // Cuando envían el formulario de crear cuenta
  e.preventDefault(); // Evita que la página se recargue
  const nuevoUsuario = { // Crea un objeto con los datos del nuevo usuario
    username: document.getElementById('reg-usuario').value, // Guarda el nombre de usuario
    email: document.getElementById('reg-correo').value, // Guarda el correo electrónico
    password: document.getElementById('reg-clave').value // Guarda la contraseña elegida
  };

  const lista = JSON.parse(localStorage.getItem('usuariosVet')) || []; // Lee los usuarios ya guardados en el navegador o crea una lista vacía
  lista.push(nuevoUsuario); // Agrega el nuevo usuario al final de la lista
  localStorage.setItem('usuariosVet', JSON.stringify(lista)); // Convierte la lista a texto JSON y la guarda en el navegador

  formRegistro.reset(); // Limpia las cajitas del formulario de registro
  tabLogin.click(); // Vuelve automáticamente a la pestaña de Iniciar Sesión
  mensajeLogin.textContent = `Cuenta creada para ${nuevoUsuario.username}. ¡Ya puedes ingresar!`; // Muestra aviso de éxito
  mensajeLogin.className = 'login-box__msg login-box__msg--ok'; // Pinta el aviso de verde
});

// ================= 4. INICIAR SESIÓN (USUARIOS NUEVOS + API EXTERNA) =================
formLogin.addEventListener('submit', async (e) => { // Escucha el envío del login; "async" permite esperar a la API
  e.preventDefault(); // Evita que la página se recargue
  const username = document.getElementById('usuario').value; // Toma el usuario o correo escrito
  const password = document.getElementById('clave').value; // Toma la contraseña escrita

  const guardados = JSON.parse(localStorage.getItem('usuariosVet')) || []; // Busca usuarios creados en "Crear Cuenta"
  const usuarioLocal = guardados.find((u) => (u.username === username || u.email === username) && u.password === password); // Verifica si coincide usuario/correo y clave

  if (usuarioLocal) { // Si el usuario fue creado con el formulario de registro
    mensajeLogin.textContent = `Bienvenido, ${usuarioLocal.username} (${usuarioLocal.email})`; // Muestra saludo con su correo
    mensajeLogin.className = 'login-box__msg login-box__msg--ok'; // Pinta el texto de verde
    btnSalir.classList.remove('oculto'); // Muestra el botón "Cerrar Sesión"
    return; // Termina aquí porque ya ingresó con éxito
  }

  const respuesta = await fetch('https://dummyjson.com/auth/login', { // Si no es usuario local, consulta la API externa por internet
    method: 'POST', // Envía datos de forma segura hacia el servidor
    headers: { 'Content-Type': 'application/json' }, // Indica que los datos van en formato JSON
    body: JSON.stringify({ username, password }) // Convierte usuario y clave en texto plano JSON para enviarlos
  });

  const datos = await respuesta.json(); // Convierte la respuesta de la API a un objeto legible

  if (respuesta.ok) { // Si la API aprobó las credenciales (ej. emilys / emilyspass)
    mensajeLogin.textContent = `Bienvenido, ${datos.firstName} (Acceso API autorizado)`; // Muestra el nombre devuelto por la API
    mensajeLogin.className = 'login-box__msg login-box__msg--ok'; // Pinta el mensaje de verde
    btnSalir.classList.remove('oculto'); // Muestra el botón "Cerrar Sesión"
  } else { // Si ni el registro local ni la API aceptaron los datos
    mensajeLogin.textContent = 'Usuario o contraseña incorrectos'; // Muestra aviso de error
    mensajeLogin.className = 'login-box__msg login-box__msg--error'; // Pinta el mensaje de rojo
  }
});

btnSalir.addEventListener('click', () => { // Cuando presionan "Cerrar Sesión"
  formLogin.reset(); // Limpia usuario y contraseña
  btnSalir.classList.add('oculto'); // Vuelve a ocultar el botón "Cerrar Sesión"
  mensajeLogin.textContent = 'Sesión cerrada. Prueba: emilys / emilyspass'; // Restaura el mensaje guía
  mensajeLogin.className = 'login-box__msg'; // Devuelve el color gris normal
});

// ================= 5. MODAL DE CONSULTAS Y PAGOS EN BS. =================
const modal = document.getElementById('modal-cita'); // Guarda la ventana emergente de citas
const selectServicio = document.getElementById('cita-servicio'); // Guarda la lista desplegable de servicios
const precioTexto = document.getElementById('cita-precio'); // Guarda el cartel que muestra el total en Bs.
const mensajeCita = document.getElementById('cita-mensaje'); // Guarda el mensaje final de confirmación

function actualizarPrecio() { // Función que actualiza el monto en Bs. según el servicio elegido
  const opcion = selectServicio.options[selectServicio.selectedIndex]; // Obtiene la opción seleccionada actualmente
  precioTexto.textContent = `Total a pagar: Bs. ${opcion.dataset.precio}`; // Lee "data-precio" y muestra el total en Bolivianos
}

selectServicio.addEventListener('change', actualizarPrecio); // Actualiza el precio en Bs. cada vez que cambian de servicio

document.querySelectorAll('.btn-agendar').forEach((boton) => { // Recorre todos los botones de agendar cita
  boton.addEventListener('click', () => { // Al hacer clic en cualquiera de ellos
    selectServicio.value = boton.dataset.servicio; // Selecciona automáticamente el servicio del botón presionado
    actualizarPrecio(); // Calcula y muestra su precio en Bs.
    mensajeCita.textContent = ''; // Limpia mensajes anteriores
    modal.classList.add('modal--activo'); // Muestra la ventana emergente
  });
});

document.getElementById('cerrar-modal').addEventListener('click', () => { // Al tocar la "X" de la ventana
  modal.classList.remove('modal--activo'); // Oculta la ventana emergente
});

document.getElementById('form-cita').addEventListener('submit', (e) => { // Al confirmar el registro de la consulta
  e.preventDefault(); // Evita que la página se recargue
  const perro = document.getElementById('cita-mascota').value; // Toma el nombre del perro
  const raza = document.getElementById('cita-raza').value; // Toma la raza del perro
  const dueno = document.getElementById('cita-dueno').value; // Toma el nombre del dueño
  const pago = document.getElementById('cita-pago').value; // Toma el método de pago (Efectivo, QR o Tarjeta)
  const monto = selectServicio.options[selectServicio.selectedIndex].dataset.precio; // Toma el precio en Bs.

  mensajeCita.textContent = `✅ Registrado: ${perro} (${raza}) • Dueño: ${dueno} • Pago: ${pago} - Bs. ${monto}`; // Muestra el comprobante completo
  mensajeCita.className = 'login-box__msg login-box__msg--ok'; // Pinta la confirmación de verde
  e.target.reset(); // Limpia los campos del formulario
  actualizarPrecio(); // Reinicia el visor de precio
});