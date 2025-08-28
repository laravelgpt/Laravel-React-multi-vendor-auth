<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        User::updateOrCreate(['email' => 'admin@example.com'], [
            'name' => 'Admin User',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Create regular user
        User::updateOrCreate(['email' => 'user@example.com'], [
            'name' => 'Regular User',
            'password' => Hash::make('password'),
            'role' => 'user',
        ]);

        // Create customer user
        User::updateOrCreate(['email' => 'customer@example.com'], [
            'name' => 'Customer User',
            'password' => Hash::make('password'),
            'role' => 'customer',
        ]);

        // Create additional factory users if needed
        if (User::count() < 10) {
            User::factory(3)->create(['role' => 'user']);
            User::factory(2)->create(['role' => 'admin']);
            User::factory(2)->create(['role' => 'customer']);
        }
    }
}
