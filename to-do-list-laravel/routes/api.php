
<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ListController;

Route::get('/list/todo', [ListController::class, 'todo']);
Route::post('/list/add', [ListController::class, 'add']);
Route::post('/list/delete', [ListController::class, 'delete']);
