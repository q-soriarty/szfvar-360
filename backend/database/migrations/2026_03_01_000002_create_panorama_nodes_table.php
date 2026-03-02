<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('panorama_nodes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('checkpoint_id')->constrained()->cascadeOnDelete();
            $table->string('name', 255);
            $table->string('image_path', 500);
            $table->string('thumbnail_path', 500)->nullable();
            $table->float('default_yaw')->default(0);
            $table->float('default_pitch')->default(0);
            $table->float('default_fov')->default(90);
            $table->boolean('is_entry_point')->default(false);
            $table->integer('sort_order')->default(0);
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('panorama_nodes');
    }
};
