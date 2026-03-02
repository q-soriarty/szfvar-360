<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('panorama_links', function (Blueprint $table) {
            $table->id();
            $table->foreignId('from_node_id')->constrained('panorama_nodes')->cascadeOnDelete();
            $table->foreignId('to_node_id')->constrained('panorama_nodes')->cascadeOnDelete();
            $table->float('yaw')->default(0);
            $table->float('pitch')->default(0);
            $table->string('label', 100)->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('panorama_links');
    }
};
