
const emailCorrecto = "usuario1@jwallet.com";
const passwordCorrecto = "123456789";

$("#formLogin").submit(function (event) {
  event.preventDefault();

  const emailIngresado = $("#email").val();
  const passwordIngresado = $("#password").val();

  if (emailIngresado === emailCorrecto && passwordIngresado === passwordCorrecto) {
    $("#alert-container").html('<div class="alert alert-success">¡Bienvenido!</div>');
    setTimeout(function () {
      window.location.href = "menu.html";
    }, 2000);
  } else {
    $("#alert-container").html('<div class="alert alert-danger">Email o Contraseña Incorrectos</div>');

  }

});