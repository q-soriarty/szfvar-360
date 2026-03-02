<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PanoramaController extends Controller
{
    /** GET /api/panoramas/{id} - Node: kep URL, linkek, hotspotok */
    public function show(int $id): JsonResponse
    {
        // TODO: DB query - panorama_node + links + hotspots
        return response()->json(['data' => null]);
    }

    /** POST /api/panoramas - Uj node (admin) */
    public function store(Request $request): JsonResponse
    {
        // TODO: Validate + insert
        return response()->json(['data' => null], 201);
    }

    /** PUT /api/panoramas/{id} - Node modositas (admin) */
    public function update(Request $request, int $id): JsonResponse
    {
        // TODO: Validate + update
        return response()->json(['data' => null]);
    }

    /** DELETE /api/panoramas/{id} - Node torles (admin) */
    public function destroy(int $id): JsonResponse
    {
        // TODO: Delete node + cascade links
        return response()->json(null, 204);
    }
}
