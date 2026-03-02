<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    /** POST /api/auth/login - Bejelentkezes, token visszaadas */
    public function login(Request $request): JsonResponse
    {
        // TODO: Validate credentials, return Bearer token
        return response()->json(['token' => '']);
    }
}
