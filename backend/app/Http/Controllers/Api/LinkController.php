<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LinkController extends Controller
{
    /** POST /api/links - Uj navigacios link (admin) */
    public function store(Request $request): JsonResponse
    {
        // TODO: Validate + insert
        return response()->json(['data' => null], 201);
    }

    /** DELETE /api/links/{id} - Link torles (admin) */
    public function destroy(int $id): JsonResponse
    {
        // TODO: Delete link
        return response()->json(null, 204);
    }
}
