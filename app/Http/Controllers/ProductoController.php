<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ProductoController extends Controller
{
    public function list()
    {
        $response = Http::get('http://127.0.0.1:8000/api/product');

        $productos = $response->json();

        return view('productos.index', compact('productos'));
    }
}
