<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('riasec_questions', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique(); // q_r1, q_i1, ...
            $table->string('category'); // RIASEC_R, RIASEC_I, ...
            $table->text('text');
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('ground_truth_samples', function (Blueprint $table) {
            $table->id();
            $table->string('student_name');
            $table->string('actual_major_code'); // RPL, DKV, TB, ATPH
            $table->json('scores'); // {MAT: 92, ..., RIASEC_C: 88}
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ground_truth_samples');
        Schema::dropIfExists('riasec_questions');
    }
};
