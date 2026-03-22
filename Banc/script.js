// --- Variables globales ---
let mostrarModal = true;

// --- Calcular crédito ---
document.getElementById("calcular").addEventListener("click", function() {
  const monto = parseFloat(document.getElementById("monto").value);
  const meses = parseInt(document.getElementById("meses").value);
  const tasaAnual = parseFloat(document.getElementById("tasa").value);

  if (isNaN(monto) || isNaN(meses)) {
    alert("Por favor ingresa valores válidos.");
    return;
  }

  const tasaMensual = tasaAnual / 12 / 100;
  const cuota = (monto * tasaMensual) / (1 - Math.pow(1 + tasaMensual, -meses));
  let saldo = monto;

  let tabla = `
    <strong>Resultados del Crédito:</strong><br>
    Cuota mensual: ${cuota.toFixed(2)} COP<br>
    Total a pagar: ${(cuota * meses).toFixed(2)} COP<br>
    Intereses totales: ${(cuota * meses - monto).toFixed(2)} COP
    <br><br>
    <strong>📆 Plan de Pagos:</strong>
    <table>
      <tr>
        <th>Mes</th>
        <th>Interés</th>
        <th>Capital</th>
        <th>Cuota</th>
        <th>Saldo Restante</th>
      </tr>
  `;

  for (let i = 1; i <= meses; i++) {
    const interes = saldo * tasaMensual;
    const capital = cuota - interes;
    saldo -= capital;

    tabla += `
      <tr>
        <td>${i}</td>
        <td>${interes.toFixed(2)}</td>
        <td>${capital.toFixed(2)}</td>
        <td>${cuota.toFixed(2)}</td>
        <td>${saldo > 0 ? saldo.toFixed(2) : 0}</td>
      </tr>
    `;
  }

  tabla += `</table>`;
  document.getElementById("resultado").innerHTML = tabla;
});

// --- Evento para cambio de tasa ---
document.getElementById("tasa").addEventListener("change", function() {
  alert("Has cambiado la tasa de interés a " + this.value + "%");
});

// --- Efecto visual del botón ---
const boton = document.getElementById("calcular");
boton.addEventListener("mouseover", function() {
  this.style.background = "#0066ff";
});
boton.addEventListener("mouseout", function() {
  this.style.background = "#004aad";
});

// --- Modal de salida ---
window.addEventListener("beforeunload", function(event) {
  if (mostrarModal) {
    event.preventDefault();
    event.returnValue = ""; // Necesario para activar beforeunload
    document.getElementById("salidaModal").style.display = "flex";
    return "";
  }
});

// --- Botón quedarse ---
document.getElementById("quedarme").addEventListener("click", function() {
  alert("🎉 ¡Perfecto! Has ganado un 5% de descuento.");
  document.getElementById("salidaModal").style.display = "none";
  mostrarModal = false;
});

// --- Botón salir ---
document.getElementById("salir").addEventListener("click", function() {
  mostrarModal = false;
  window.location.href = "https://www.google.com"; // Puedes cambiarlo
});
