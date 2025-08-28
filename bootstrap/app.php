<?php

use App\Http\Middleware\AdminMiddleware;
use App\Http\Middleware\CustomerMiddleware;
use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Inertia\Inertia;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->alias([
            'admin' => AdminMiddleware::class,
            'customer' => CustomerMiddleware::class,
        ]);

        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Handle 404 errors
        $exceptions->render(function (\Symfony\Component\HttpKernel\Exception\NotFoundHttpException $e) {
            return Inertia::render('errors/404', [
                'status' => 404,
                'title' => 'Page Not Found',
                'message' => 'The page you\'re looking for doesn\'t exist.'
            ])->toResponse(request())->setStatusCode(404);
        });

        // Handle 403 errors
        $exceptions->render(function (\Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException $e) {
            return Inertia::render('errors/403', [
                'status' => 403,
                'title' => 'Access Forbidden',
                'message' => 'You don\'t have permission to access this resource.'
            ])->toResponse(request())->setStatusCode(403);
        });

        // Handle 401 errors
        $exceptions->render(function (\Illuminate\Auth\AuthenticationException $e) {
            return Inertia::render('errors/401', [
                'status' => 401,
                'title' => 'Unauthorized',
                'message' => 'You need to be authenticated to access this page.'
            ])->toResponse(request())->setStatusCode(401);
        });

        // Handle 422 validation errors
        $exceptions->render(function (\Illuminate\Validation\ValidationException $e) {
            return Inertia::render('errors/422', [
                'status' => 422,
                'title' => 'Validation Error',
                'message' => 'The request couldn\'t be processed due to validation errors.'
            ])->toResponse(request())->setStatusCode(422);
        });

        // Handle 500 server errors
        $exceptions->render(function (\Throwable $e) {
            if (app()->environment('production')) {
                return Inertia::render('errors/500', [
                    'status' => 500,
                    'title' => 'Server Error',
                    'message' => 'Something went wrong on our end. Please try again later.'
                ])->toResponse(request())->setStatusCode(500);
            }
        });
    })->create();
