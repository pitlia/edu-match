<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GroundTruthSample extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_name',
        'actual_major_code',
        'scores',
    ];

    protected $casts = [
        'scores' => 'array',
    ];
}
