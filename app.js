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

function abrirTurnoCajaRegistradora() {
  let totalRecaudadoTurno = 0;
  let cantidadVentasTurno = 0;
  let opcionCaja = 0;

  do {
    const entradaOpcion = prompt(
      " MENÚ CAJA REGISTRADORA \n" +
      "1. Registrar venta y cobrar\n" +
      "2. Consultar resumen y promedio de ventas\n" +
      "3. Cotizar pedido con descuento\n" +
      "4. Salir\n" +
      "Seleccione una opción (1-4):"
    );

    opcionCaja = entradaOpcion === null ? 4 : Number(entradaOpcion.trim());

    switch (opcionCaja) {
      case 1: {
        const codigo = Number(prompt(
          `1. Americano ($${PRECIO_AMERICANO})\n2. Capuchino ($${PRECIO_CAPUCHINO})\n3. Latte ($${PRECIO_LATTE})\nElija producto (1-3):`
        ));
        let producto = "";
        let precio = 0;

        if (codigo === 1) {
          producto = "Americano";
          precio = PRECIO_AMERICANO;
        } else if (codigo === 2) {
          producto = "Capuchino";
          precio = PRECIO_CAPUCHINO;
        } else if (codigo === 3) {
          producto = "Latte";
          precio = PRECIO_LATTE;
        } else {
          console.log("[ERROR] Producto no válido.");
          break;
        }

        const cantidad = Number(prompt(`Cantidad de ${producto}:`));
        if (Number.isNaN(cantidad) || cantidad <= 0 || !Number.isInteger(cantidad)) {
          console.log("[ERROR] Cantidad inválida.");
          break;
        }

        const descuento = cantidad >= 3 ? 10 : 0; // 10% desde 3 unidades
        const totalCobrar = calcularTotalPedidoCafe(precio, cantidad, descuento);
        const pagoCliente = Number(prompt(`Total a pagar: $${totalCobrar} (Desc. ${descuento}%).\nEfectivo recibido:`));

        if (Number.isNaN(pagoCliente) || pagoCliente < totalCobrar) {
          console.log(`[ERROR] Efectivo insuficiente. Se requieren $${totalCobrar}.`);
          break;
        }

        const vuelto = calcularVueltoCafe(pagoCliente, totalCobrar);
        totalRecaudadoTurno += totalCobrar;
        cantidadVentasTurno++;

        console.log(
          `[VENTA #${cantidadVentasTurno}] ${cantidad} x ${producto} | Desc: ${descuento}% | Total: $${totalCobrar} | Pago: $${pagoCliente} | Vuelto: $${vuelto}`
        );
        break;
      }

      case 2: {
        const promedio = calcularPromedioVentaCafe(totalRecaudadoTurno, cantidadVentasTurno);
        console.log(
          `[RESUMEN] Ventas: ${cantidadVentasTurno} | Recaudado: $${totalRecaudadoTurno} | Promedio por venta: $${promedio.toFixed(2)}`
        );
        break;
      }
      
      case 3: {
        const precioCotizado = Number(prompt("Precio unitario del producto:"));
        const unidades = Number(prompt("Cantidad de unidades:"));
        const porcentaje = Number(prompt("Porcentaje de descuento (0-50):"));

        if (
          Number.isNaN(precioCotizado) || Number.isNaN(unidades) || Number.isNaN(porcentaje) ||
          precioCotizado <= 0 || unidades <= 0 || porcentaje < 0 || porcentaje > 50
        ) {
          console.log("[ERROR] Datos inválidos para cotizar.");
          break;
        }

        const totalEstimado = calcularTotalPedidoCafe(precioCotizado, unidades, porcentaje);
        console.log(`[COTIZACIÓN] ${unidades} x $${precioCotizado} con ${porcentaje}% desc. = $${totalEstimado}`);
        break;
      }

      case 4:
        console.log("Sesión de caja cerrada. ¡Hasta pronto!");
        break;

      default:
        console.log("[OPCIÓN NO VÁLIDA] Ingrese un número entre 1 y 4.");
        break;
    }
  } while (opcionCaja !== 4);
}

function iniciarSistemaCajaCafeteria() {
  if (autenticarCajeroCafeteria()) {
    abrirTurnoCajaRegistradora();
  } else {
    console.log("No se pudo iniciar el menú por fallo en la autenticación.");
  }
}

iniciarSistemaCajaCafeteria();
