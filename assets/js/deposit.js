
let balanceDB = Number(localStorage.getItem("balance")) || 100000;

$("#balance").text(balanceDB.toLocaleString("es-CL"));

$("#formDeposito").submit(function (event) {
  event.preventDefault();

  let montoDeposito = $("#monto").val();
  montoDeposito = Number(montoDeposito);

  balanceDB += Number(montoDeposito);
  localStorage.setItem("balance", balanceDB);

  $("#balance").text(balanceDB.toLocaleString("es-CL"));

  $("#formDeposito")[0].reset();

  let montoString = montoDeposito.toLocaleString("es-CL");

  $("#alert-container").html(`<div class="alert alert-success">Usted ha depositado $${montoString}. Tu saldo actual es $${balanceDB.toLocaleString("es-CL")}.</div>`);
  setTimeout(function(){
    window.location.href = "menu.html";
  }, 2000);

});

