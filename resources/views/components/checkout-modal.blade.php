<div id="checkout-modal" class="fixed inset-0 hidden bg-black bg-opacity-50 flex items-center justify-center z-50">
  <div class="bg-white dark:bg-gray-800 w-full max-w-lg rounded-lg shadow-lg p-6">
    <h2 class="text-2xl font-bold mb-4">Resumen de tu orden</h2>

    {{-- Aquí puedes meter @foreach ($cart as $item) ... --}}
    <div class="divide-y divide-gray-200 dark:divide-gray-700 mb-4">
      <div class="flex justify-between py-2">
        <span>Camisa Manga Larga (x2)</span>
        <span>S/ 159.80</span>
      </div>
    </div>

    <div class="mt-4 space-y-1">
      <div class="flex justify-between">
        <span class="font-semibold">Subtotal:</span>
        <span>S/ 209.70</span>
      </div>
      <div class="flex justify-between">
        <span class="font-semibold">IGV (18%):</span>
        <span>S/ 37.75</span>
      </div>
      <div class="flex justify-between text-xl font-bold">
        <span>Total:</span>
        <span>S/ 247.45</span>
      </div>
    </div>

    <div class="mt-6 flex justify-end space-x-3">
      <button onclick="closeCheckoutModal()"
              class="px-4 py-2 rounded border">Cancelar</button>

      <form method="POST" action="">
        @csrf
        <button type="submit"
                class="bg-[#c8a97e] text-white px-4 py-2 rounded">
          Confirmar y pagar
        </button>
      </form>
    </div>
  </div>
</div>
