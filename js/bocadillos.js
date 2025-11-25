$(document).ready(function () {
  let carrito = [];

  // Cargar bocadillos desde PHP
  $.ajax({
    url: "php/getBocadillos.php",
    type: "GET",
    dataType: "json",
    success: function (response) {
      if (response.length > 0) {
        response.forEach(function (prod) {
          $("#listaBocadillos").append(`
            <div class="d-flex justify-content-between align-items-center border rounded p-2">
              <div class="text-start w-75">
                <h5 class="m-0">${prod.NombreProducto}</h5>
                <small class="text-muted">${prod.DescripcionProducto}</small>
              </div>
              <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-outline-secondary menos">-</button>
                <input type="number" class="form-control form-control-sm cantidad" value="0" min="0" style="width:60px;">
                <button class="btn btn-sm btn-outline-secondary mas">+</button>
                <button class="btn btn-sm btn-success addCarrito" 
                        data-nombre="${prod.NombreProducto}" 
                        data-precio="${prod.PrecioProducto}">
                  Añadir
                </button>
              </div>
            </div>
          `);
        });

        // Eventos + y -
        $(".mas").on("click", function () {
          let input = $(this).siblings(".cantidad");
          input.val(parseInt(input.val()) + 1);
        });

        $(".menos").on("click", function () {
          let input = $(this).siblings(".cantidad");
          let val = parseInt(input.val());
          if (val > 1) input.val(val - 1);
        });

        // Añadir al carrito
        $(".addCarrito").on("click", function () {
          const nombre = $(this).data("nombre");
          const precio = parseFloat($(this).data("precio"));
          const cantidad = parseInt($(this).siblings(".cantidad").val());

          const existente = carrito.find(item => item.nombre === nombre);

          if (existente) {
            existente.cantidad += cantidad;
          } else {
            carrito.push({ nombre, precio, cantidad });
          }

          actualizarCarrito();
        });
      } else {
        $("#listaBocadillos").html("<p>No hay bocadillos disponibles.</p>");
      }
    },
    error: function () {
      $("#listaBocadillos").html("<p>Error al cargar los bocadillos.</p>");
    },
  });

  // Actualizar vista del carrito
  function actualizarCarrito() {
    $("#carrito").empty();
    let total = 0;

    carrito.forEach(item => {
      const subtotal = item.precio * item.cantidad;
      total += subtotal;

      $("#carrito").append(`
        <div class="d-flex justify-content-between align-items-center mb-2">
          <div>
            <strong>${item.nombre}</strong><br>
            <small>${item.cantidad} x ${item.precio.toFixed(2)} €</small>
          </div>
          <div class="text-end">
            <span class="fw-bold">${subtotal.toFixed(2)} €</span>
          </div>
        </div>
      `);
    });

    $("#total").text(total.toFixed(2) + " €");
  }
});
