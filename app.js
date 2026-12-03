const CAJERO_AUTORIZADO = "STEVEN VELEZ";
const CLAVE_CAJA_CAFETERIA = "NEWWORD";
const MAX_INTENTOS_CAJA = 3;

const PRECIO_AMERICANO = 4500;
const PRECIO_CAPUCHINO = 6500;
const PRECIO_LATTE = 7200;

const calcularTotalPedidoCafe = (precioUnitario, cantidad, porcentajeDescuento) => {
  const subtotal = precioUnitario * cantidad;
  const descuento = (subtotal * porcentajeDescuento) / 100;
  return subtotal - descuento;
};

const calcularVueltoCafe = (efectivoRecibido, totalCobrar) => {
  return efectivoRecibido - totalCobrar;
};

const calcularPromedioVentaCafe = (totalRecaudado, cantidadVentas) => {
  if (cantidadVentas === 0) {
    return 0;
  }
  return totalRecaudado / cantidadVentas;
};

function autenticarCajeroCafeteria() {
  let intentosFallidos = 0;
  let accesoConcedido = false;

  console.log("CAJA REGISTRADORA - CAFETERÍA AROMA & GRANO");

  while (intentosFallidos < MAX_INTENTOS_CAJA && !accesoConcedido) {
    const cajeroIngresado = prompt("Ingrese el usuario del cajero:");
    const claveIngresada = prompt("Ingrese la contraseña de la caja:");

    if (!cajeroIngresado || !claveIngresada) {
      intentosFallidos++;
      const restantes = MAX_INTENTOS_CAJA - intentosFallidos;
      console.log(`[AVISO] Campos vacíos. Intentos restantes: ${restantes}`);
    } else if (cajeroIngresado === CAJERO_AUTORIZADO && claveIngresada === CLAVE_CAJA_CAFETERIA) {
      accesoConcedido = true;
      console.log(`[ACCESO CONCEDIDO] Bienvenido a la caja, ${cajeroIngresado}.\n`);
      return true;
    } else {
      intentosFallidos++;
      const restantes = MAX_INTENTOS_CAJA - intentosFallidos;
      console.log(`[ERROR] Credenciales incorrectas. Intentos restantes: ${restantes}`);
    }
  }

  console.log("[BLOQUEADO] Se agotaron los 3 intentos permitidos.");
  return false;
}
