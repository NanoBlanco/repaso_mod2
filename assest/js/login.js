const formulario = document.querySelector("form");
const usuarioInput = document.querySelector("#usuario");
const claveInput = document.querySelector("#clave");
const mensaje = document.querySelector("#mensaje");
const USUARIO_VALIDO = "ADMIN";
const CLAVE_VALIDA = "123456";

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const usuario = usuarioInput.value.trim();
  const clave = claveInput.value.trim();

  if (usuario === "" || clave === "") {
    mensaje.style.display = "block";
    mensaje.innerText = "Debe completar los campos";
    return;
  } else if (clave.length < 6) {
    mensaje.style.display = "block";
    mensaje.innerText = "La contraseña debe tener al menos 6 caracteres";
    return;
  }

  if (usuario !== USUARIO_VALIDO || clave !== CLAVE_VALIDA) {
    mensaje.style.display = "block";
    mensaje.innerText = "Usuario o contraseña incorrectos";
    return;
  }

  alert("Login exitoso");
  window.location.href = "usuarios.html";
});
usuarioInput.addEventListener("input", ocultarError);

claveInput.addEventListener("input", ocultarError);

function ocultarError() {
  mensaje.style.display = "none";
}
