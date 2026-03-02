<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UploadController extends Controller
{
    /** POST /api/upload - Panorama kep feltoltes (multipart, max 50MB) */
    public function store(Request $request): JsonResponse
    {
        // TODO: Validate file (JPEG/PNG, equirectangular 2:1)
        // TODO: move_uploaded_file -> storage/panoramas/
        return response()->json(['data' => ['path' => '']], 201);
    }
}
