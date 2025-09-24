document.getElementById('confirmar-pago').addEventListener('click', function () {
    let ventaData = {
        RefClienteId: 1, // el ID del cliente logueado
        montoTotal: 200,
        igv: 36,
        total: 236,
        detalles: [
            { RefProductoId: 5, cantidad: 2, subtotal: 100 },
            { RefProductoId: 8, cantidad: 1, subtotal: 100 }
        ]
    };

    fetch('/ventas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': '{{ csrf_token() }}'
        },
        body: JSON.stringify(ventaData)
    })
    .then(res => res.json())
    .then(data => {
        console.log("Venta creada:", data);
        window.location.href = `/pagos/${data.venta.id}`;
    })
    .catch(err => console.error(err));
});
