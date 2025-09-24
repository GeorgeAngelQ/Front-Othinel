<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {{ __('Tienda Othinel') }}
        </h2>
    </x-slot>

    <div class="py-8">
        <main class="shop-main">
            <h2 class="section-title text-2xl font-bold mb-6">Nuestros productos</h2>

            <section id="product-grid"
                class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            </section>

        </main>

        <footer class="shop-footer text-center mt-8 text-gray-600 dark:text-gray-400">
            <small>© <span id="year"></span> Othniel. Todos los derechos reservados.</small>
        </footer>
    </div>
</x-app-layout>
