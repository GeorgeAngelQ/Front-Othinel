<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ClienteController extends Controller
{
    public function list()
    {
        $response = Http::get('http://127.0.0.1:8000/api/customer');

        $clientes = $response->json();

        return view('clientes.index', compact('clientes'));
    }
}
