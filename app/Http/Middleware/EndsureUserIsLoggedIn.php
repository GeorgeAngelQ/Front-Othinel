<?php

namespace App\Http\Middleware\Middleware;

use Closure;
use Illuminate\Support\Facades\Auth;

class EndsureUserIsLoggedIn
{
    public function handle($request, Closure $next)
    {
        if (!Auth::check()) {
            return redirect('/login');
        }
        return $next($request);
    }
}
