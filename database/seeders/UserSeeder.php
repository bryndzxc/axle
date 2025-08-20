<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin user
        User::firstOrCreate(
            ['email' => 'admin@axle.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'status' => 'active',
                'phone' => '+1234567890',
                'address' => '123 Admin Street, Admin City, AC 12345'
            ]
        );

        // Dispatcher user
        User::firstOrCreate(
            ['email' => 'dispatcher@axle.com'],
            [
                'name' => 'Dispatcher User',
                'password' => Hash::make('password'),
                'role' => 'dispatcher',
                'status' => 'active',
                'phone' => '+1234567891',
                'address' => '456 Dispatch Avenue, Dispatch City, DC 67890'
            ]
        );

        // Driver user
        User::firstOrCreate(
            ['email' => 'driver@axle.com'],
            [
                'name' => 'Driver User',
                'password' => Hash::make('password'),
                'role' => 'driver',
                'status' => 'active',
                'phone' => '+1234567892',
                'address' => '789 Driver Road, Driver City, DR 13579'
            ]
        );

        // Customer user
        User::firstOrCreate(
            ['email' => 'customer@axle.com'],
            [
                'name' => 'Customer User',
                'password' => Hash::make('password'),
                'role' => 'customer',
                'status' => 'active',
                'phone' => '+1234567893',
                'address' => '321 Customer Lane, Customer City, CU 24680'
            ]
        );

        // Additional test users
        User::firstOrCreate(
            ['email' => 'john.doe@axle.com'],
            [
                'name' => 'John Doe',
                'password' => Hash::make('password'),
                'role' => 'driver',
                'status' => 'active',
                'phone' => '+1555123456',
                'address' => '555 Oak Street, Springfield, SP 12345'
            ]
        );

        User::firstOrCreate(
            ['email' => 'jane.smith@axle.com'],
            [
                'name' => 'Jane Smith',
                'password' => Hash::make('password'),
                'role' => 'customer',
                'status' => 'active',
                'phone' => '+1555987654',
                'address' => '777 Pine Avenue, Riverside, RS 67890'
            ]
        );
    }
}
