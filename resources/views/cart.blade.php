<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {{ __('Carrito de compras') }}
        </h2>
    </x-slot>

    <div class="py-8">
        <main class="checkout-main max-w-6xl mx-auto">
            <section class="cart-card bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6">
                <h2 class="text-2xl font-bold mb-4">Tu carrito</h2>

                <div class="overflow-x-auto">
                    <table class="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow">
                        <thead class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                            <tr>
                                <th class="px-4 py-2 text-left">Producto</th>
                                <th class="px-4 py-2 text-center">Talla</th>
                                <th class="px-4 py-2 text-center">Precio</th>
                                <th class="px-4 py-2 text-center">Cantidad</th>
                                <th class="px-4 py-2 text-center">Subtotal</th>
                                <th class="px-4 py-2 text-center">Acción</th>
                            </tr>
                        </thead>
                        <tbody id="cart-body" class="divide-y divide-gray-200 dark:divide-gray-600">
                            <!-- Se llena por JS -->
                        </tbody>
                    </table>
                </div>


                <div class="totals mt-6 space-y-2">
                    <div class="flex justify-between"><span>Subtotal</span><strong id="subtotal">S/ 0.00</strong></div>
                    <div class="flex justify-between"><span>IGV (18%)</span><strong id="igv">S/ 0.00</strong></div>
                    <div class="flex justify-between text-xl font-bold">
                        <span>Total</span><strong id="total">S/ 0.00</strong>
                    </div>
                </div>
            </section>

            <!-- 💳 Métodos de pago -->
            <!-- 💳 Métodos de pago estilo tarjetas -->
<section class="pay-card bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
  <h2 class="text-2xl font-bold mb-6">¿Cómo deseas pagar?</h2>

  <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
    <!-- VISA -->
    <button class="flex items-center justify-center border rounded-lg hover:shadow-lg transition">
      <img src="https://vectorseek.com/wp-content/uploads/2023/08/Mercado-Pago-Logo-Vector.svg-.png"
           alt="VISA" class="h-8">
    </button>


    <!-- PayPal -->
    <button class="flex items-center justify-center border rounded-lg p-3 hover:shadow-lg transition">
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png"
           alt="PayPal" class="h-8">
    </button>


    <!-- USDT -->
    <button class="flex items-center justify-center border rounded-lg p-3 hover:shadow-lg transition">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS04Udrr2ddB8qzHzjOWV-rZJqqn682W9K6-Q&s"
           alt="USDT" class="h-8">
    </button>

  </div>
</section>



            <!-- Modal QR -->
            <div id="qr-modal" class="hidden fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <div class="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
                    <h3 id="qr-title" class="font-bold text-lg mb-4">Paga con QR</h3>
                    <img id="qr-image" src="" alt="Código QR" class="mx-auto mb-4 w-48 h-48" />
                    <button class="btn border px-4 py-2 rounded" id="qr-close">Cerrar</button>
                </div>
            </div>
        </main>
    </div>
</x-app-layout>




