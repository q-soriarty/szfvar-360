<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hotspots', function (Blueprint $table) {
            $table->id();
            $table->foreignId('node_id')->constrained('panorama_nodes')->cascadeOnDelete();
            $table->enum('type', ['info', 'image', 'link', 'audio', 'video'])->default('info');
            $table->float('yaw');
            $table->float('pitch');
            $table->string('title', 255)->nullable();
            $table->text('content')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hotspots');
    }
};
