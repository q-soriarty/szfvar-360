<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAuth
{
    /**
     * Bearer token ellenorzes admin vegpontokhoz.
     * A token a settings tablaban tarolodik (admin_token kulcs).
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        // TODO: Osszevetni a DB-ben tarolt admin_token-nel
        // $storedToken = DB::table('settings')->where('setting_key', 'admin_token')->value('setting_value');

        return $next($request);
    }
}
