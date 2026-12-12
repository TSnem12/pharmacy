<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Medicine;
use Illuminate\Http\Request;

class MedicineController extends Controller
{

    private function likePattern(string $text)
    {
        $text = addcslashes($text, '%_\\');
        return str_replace('*', '_', $text);
    }

    public function index(Request $request)
    {
        $query = Medicine::with('manufacturer');

        if ($request->filled('search')) {

            $pattern = '%' . $this->likePattern($request->search) . '%';

            $query->where(function ($q) use ($pattern) {

                $q->where('commercial_name_en', 'like', $pattern)
                    ->orwhere('commercial_name_ar', 'like', $pattern)
                    ->orWhere('scientific_name', 'like', $pattern);
            });
        }

        if ($request->filled('route')) {
            $query->where('route', $request->input('route'));
        }
        return $query->paginate(12);
    }


    public function suggest(Request $request)
    {
        $q = trim($request->input('q', ''));

        if (mb_strlen($q) < 2) {
            return [];
        }

        $pattern = '%' . $this->likePattern($q) . '%';

        return Medicine::select('id', 'commercial_name_en', 'commercial_name_ar')
            ->where('commercial_name_en', 'like', $pattern)
            ->orWhere('commercial_name_ar', 'like', $pattern)
            ->orderBy('commercial_name_en')
            ->limit(8)
            ->get();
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
