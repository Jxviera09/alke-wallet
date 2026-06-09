let balanceDB = Number(localStorage.getItem("balance")) || 100000;
$("#balance").text(balanceDB.toLocaleString("es-CL"));

// BOTON DEPOSITAR
$("#btnDepositar").click(function (event) {
  event.preventDefault();
  $("#mensaje").text("Redirigiendo a Depósito...");
  $("#mensaje").attr("class", "alert alert-info mt-3");
  setTimeout(function () {
    window.location.href = "deposit.html";
  }, 1500);
});

// BOTON ENVIAR

$("#btnEnviarDinero").click(function (event) {
  event.preventDefault();
  $("#mensaje").text("Redirigiendo a Enviar Dinero...");
  $("#mensaje").attr("class", "alert alert-info mt-3");
  setTimeout(function () {
    window.location.href = "sendmoney.html";
  }, 1500);
});

// BOTON TRANSACCION

$("#btnTransacciones").click(function (event) {
  event.preventDefault();
  $("#mensaje").text("Redirigiendo a Últimos Movimientos...");
  $("#mensaje").attr("class", "alert alert-info mt-3");
  setTimeout(function () {
    window.location.href = "transactions.html";
  }, 1500);
});