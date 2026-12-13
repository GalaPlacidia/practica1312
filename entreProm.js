const productos = [
  { nombre: 'Teclado mecánico', precio: 79, stock: 5 },
  { nombre: 'Ratón gaming', precio: 39, stock: 10 },
  { nombre: 'Auriculares inalámbricos', precio: 99, stock: 3 },
  { nombre: 'Monitor 4K', precio: 249, stock: 0 },
];
let productoString = JSON.stringify(productos);
//leer
let misPedidos = document.getElementById('misPedidos');
let boton = document.getElementById('procesando');
let selectProducto = document.getElementById('producto');
let cantidad = document.getElementById('cantidad');
let direccion = document.getElementById('direccion');
let pedidos = JSON.parse(localStorage.getItem('historial')) || [];

function pintar() {
  selectProducto.textContent = '';
  //array de objetos

  for (let i = 0; i < productos.length; i++) {
    //console.log('Estoy en el bucle');
    let opcion = document.createElement('option');
    opcion.value = i;
    opcion.textContent =
      productos[i].nombre + ' (' + productos[i].stock + ' en stock)';
    //console.log('1' + i, opcion.value);
    //console.log('2' + select.value[i]);
    //console.log('3' + select[i].value);

    selectProducto.appendChild(opcion);
  }
}

pintar();

let estado = document.getElementById('estadoPedido');

boton.addEventListener('click', async () => {
  boton.disabled = true;
  let valorSelect = productos[selectProducto.value];
  let valorSelec = selectProducto.value;
  let valorCantidad = Number(cantidad.value);
  console.log('ñ: ' + valorCantidad);
  console.log('c:' + valorCantidad);
  console.log('valor: ' + valorSelect.stock);
  console.log('probando:' + valorSelec);
  let precio = Number(valorSelect.precio);
  let total = precio * valorCantidad;

  function comprobarStock() {
    return new Promise((aceptar, rechazar) => {
      setTimeout(() => {
        console.log(valorSelect.stock);
        if (valorCantidad <= valorSelect.stock) {
          aceptar('completado');
        } else {
          rechazar(new Error('No hay stock suficiente'));
        }
      }, 1000);
    });
  }

  function calcularGastos(valorCantidad) {
    let gastos;

    return new Promise((aceptar, rechazar) => {
      setTimeout(() => {
        if (direccion.value.length == 0) {
          rechazar(new Error('No hay dirección'));
        }

        if (total <= 100) {
          gastos = 5;
          aceptar(gastos);
        } else {
          gastos = 0;
          aceptar(gastos);
        }
      }, 1500);
    });
  }

  function procesarPago(gastos) {
    let totalMas = total + gastos;
    console.log('tm' + totalMas);

    return new Promise((aceptar) => {
      setTimeout(() => {
        aceptar('Pago de ' + totalMas + ' euros realizado');
      }, 1500);
    });
  }

  function enviarPedido() {
    let fallo = Math.random * 100;

    return new Promise((aceptar, rechazar) => {
      setTimeout(() => {
        if (fallo <= 20) {
          rechazar('Error envio. Intente de nuevo');
        } else {
          aceptar('Pedido enviado a ' + direccion);
        }
      }, 2000);
    });
  }
  try {
    estadoPedido.textContent = 'procesando pedido';
    let gastos = await calcularGastos();
    let resultados = await Promise.all([
      comprobarStock(),
      calcularGastos(valorCantidad),
    ]);
    estadoPedido.textContent = 'pedido procesado';
    estadoPedido.textContent = 'procesando pago';
    await procesarPago(gastos);
    estadoPedido.textContent = 'Pago procesado';
    estadoPedido.textContent = 'Procesando envío';
    await enviarPedido(direccion);
    estadoPedido.textContent = 'Envío gestionado';
    productos[selectProducto.value].stock =
      Number(productos[selectProducto.value].stock) - valorCantidad;
    pintar();

    let lis = document.createElement('li');
    lis.textContent =
      productos[selectProducto.value].nombre +
      ' ' +
      productos[selectProducto.value].stock +
      ' ' +
      direccion.value;
    misPedidos.appendChild(lis);
    pedidos = JSON.parse(localStorage.getItem('historial')) || null;
    pedidos.push(
      productos[valorSelect].nombre + valorCantidad + direccion.value,
    );

    localStorage.setItem('historial', JSON.stringify(pedidos));
    pintar();
  } catch (error) {
    estadoPedido.textContent = error.message;
  } finally {
    boton.disabled = false;
  }
});
