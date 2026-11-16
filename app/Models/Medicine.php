<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Manufacturer;

class Medicine extends Model
{
    protected $fillable = [
        'manufacturer_id',
        'commercial_name_en',
        'commercial_name_ar',
        'scientific_name',
        'drug_class',
        'route',
        'price_egp',
    ];

    protected $casts = [
        'price_egp' => 'decimal:2',
    ];

    public function manufacturer()
    {
        return $this->belongsTo(Manufacturer::class);
    }
}
