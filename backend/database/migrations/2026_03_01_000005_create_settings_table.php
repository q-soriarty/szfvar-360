<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $table) {
            $table->string('setting_key', 100)->primary();
            $table->text('setting_value')->nullable();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });

        // Default settings from spec
        DB::table('settings')->insert([
            ['setting_key' => 'site_title', 'setting_value' => 'Székesfehérvár Virtuális Túra'],
            ['setting_key' => 'map_background', 'setting_value' => 'assets/map-background.jpg'],
            ['setting_key' => 'admin_token', 'setting_value' => 'CHANGEME_random_token'],
            ['setting_key' => 'analytics_id', 'setting_value' => ''],
            ['setting_key' => 'contact_email', 'setting_value' => ''],
            ['setting_key' => 'default_fov', 'setting_value' => '90'],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};
