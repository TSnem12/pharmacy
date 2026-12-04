<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Medicine;
use Illuminate\Http\Request;

class MedicineController extends Controller
{
    public function index(Request $request)
    {
        $query = Medicine::with('manufacturer');

        if ($request->filled('search')) {

            $search = $request->search;

            $query->where(function ($q) use ($search) {

                $q->where('commercial_name_en', 'like', "%{$search}%")
                    ->orwhere('commercial_name_ar', 'like', "%{$search}%")
                    ->orWhere('scientific_name', 'like', "%{$search}%");
            });
        }

        return $query->paginate(12);
    }


    public function show(Medicine $medicine)
    {
        return $medicine->load('manufacturer');
    }


    public function alternatives(Medicine $medicine)
    {
        if (! $medicine->scientific_name) {
            return [];
        }

        return Medicine::with('manufacturer')
            ->where('scientific_name', $medicine->scientific_name)
            ->where('route', $medicine->route)
            ->where('id', '!=', $medicine->id)
            ->orderBy('price_egp')
            ->limit(20)
            ->get();
    }
}
