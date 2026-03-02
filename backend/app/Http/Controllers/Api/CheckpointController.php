<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CheckpointController extends Controller
{
    /** GET /api/checkpoints - Aktiv checkpointok listaja */
    public function index(): JsonResponse
    {
        // TODO: DB query - aktiv checkpointok + node_count
        return response()->json(['data' => []]);
    }

    /** GET /api/checkpoints/{id} - Checkpoint reszletek: node-ok, linkek */
    public function show(int $id): JsonResponse
    {
        // TODO: DB query - checkpoint + panorama_nodes + links
        return response()->json(['data' => null]);
    }

    /** POST /api/checkpoints - Uj checkpoint (admin) */
    public function store(Request $request): JsonResponse
    {
        // TODO: Validate + insert
        return response()->json(['data' => null], 201);
    }

    /** PUT /api/checkpoints/{id} - Checkpoint modositas (admin) */
    public function update(Request $request, int $id): JsonResponse
    {
        // TODO: Validate + update
        return response()->json(['data' => null]);
    }

    /** DELETE /api/checkpoints/{id} - Checkpoint torles cascade (admin) */
    public function destroy(int $id): JsonResponse
    {
        // TODO: Delete checkpoint + cascade node-ok, linkek
        return response()->json(null, 204);
    }
}
