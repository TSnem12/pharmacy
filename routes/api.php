<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MedicineController;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/medicines', [MedicineController::class, 'index']);
Route::get('/medicines/suggest', [MedicineController::class, 'suggest']);
Route::get('/medicines/{medicine}', [MedicineController::class, 'show']);
Route::get('/medicines/{medicine}/alternatives', [MedicineController::class, 'alternatives']);
