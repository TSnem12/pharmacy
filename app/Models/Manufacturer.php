<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Medicine;

class Manufacturer extends Model
{
    protected $fillable = ['name'];


    public function medicines()
    {
        return $this->hasMany(Medicine::class);
    }
}
