const formLogin = document.getElementById('form-login');
const mensaje = document.getElementById('login-mensaje');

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
    mensaje.textContent = `Bienvenido, ${datos.firstName} (Acceso autorizado)`;
    mensaje.className = 'login-box__msg login-box__msg--ok';
  } else {
    mensaje.textContent = 'Usuario o contraseña incorrectos';
    mensaje.className = 'login-box__msg login-box__msg--error';
  }
});