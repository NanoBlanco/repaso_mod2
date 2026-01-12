const formulario = document.querySelector("form");
const usuarioInput = document.querySelector("#usuario");
const claveInput = document.querySelector("#clave");
const USUARIO_VALIDO = "ADMIN";
const CLAVE_VALIDA = "123456";

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const usuario = usuarioInput.value.trim();
  const clave = claveInput.value.trim();

  if (usuario === "" || clave === "") {
    alert("Debe completar los campos");
  }

  if (clave.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres");
    return;
  }

  if (usuario !== USUARIO_VALIDO || clave !== CLAVE_VALIDA) {
    alert("Usuario o contraseña incorrectos");
    return;
  }

  alert("Login exitoso");
  window.location.href = "usuarios.html";
});
