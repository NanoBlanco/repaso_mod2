$(document).ready(function () {
  renderUsuarios();
});

function getUsuarios() {
  return JSON.parse(localStorage.getItem("usuarios")) || [];
}

function saveUsuarios(usuario) {
  localStorage.setItem("usuarios", JSON.stringify(usuario));
  renderUsuarios();
}

function renderUsuarios() {
  const usuarios = getUsuarios();
  const tabla = $("#userTable");

  tabla.empty();

  usuarios.forEach((u, index) => {
    tabla.append(`
                <tr>
                    <td>${u.nombre}</td>
                    <td>${u.correo}</td>
                    <td>${u.rol}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editUsuario(${index})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteUsuario(${index})">Eliminar</button>
                    </td>
                </tr>
                `);
  });
}

$("#userForm").on("submit", function (e) {
  e.preventDefault();

  const nombre = $("#nombre").val().trim();
  const correo = $("#correo").val().trim();
  const rol = $("#rol").val();
  const index = $("#userIndex").val();

  if (!nombre || !correo || !rol) {
    alert("Todos los campos son obligatorios");
    return;
  }
  const usuarios = getUsuarios();

  if (index === "") {
    usuarios.push({ nombre, correo, rol });
  } else {
    usuarios[index] = { nombre, correo, rol };
  }

  saveUsuarios(usuarios);
  this.reset();
  $("#userIndex").val("");
});

function editUsuario(index) {
  const usuario = getUsuarios()[index];

  $("#nombre").val(usuario.nombre);
  $("#correo").val(usuario.correo);
  $("#rol").val(usuario.rol);

  $("#userIndex").val(index);
}

function deleteUsuario(index) {
  if (!confirm("¿Desea eliminiar este usuario?")) return;

  const usuarios = getUsuarios();
  usuarios.splice(index, 1);
  saveUsuarios(usuarios);
  renderUsuarios();
}
