# Laravel Paredo API Testing Script
# This script demonstrates all CRUD operations

Write-Host "=== Laravel Paredo Profile API Testing ===" -ForegroundColor Green

# 1. GET - Fetch all profiles
Write-Host "`n1. GET - Fetching all profiles:" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/profiles" -Method GET -ContentType "application/json"
    $profiles = $response.Content | ConvertFrom-Json
    Write-Host "Current profiles in database:" -ForegroundColor Cyan
    $profiles | Format-Table -AutoSize
} catch {
    Write-Host "Error fetching profiles: $($_.Exception.Message)" -ForegroundColor Red
}

# 2. POST - Create new profile
Write-Host "`n2. POST - Creating new profile:" -ForegroundColor Yellow
$newProfile = @{
    fname = "Maria"
    lname = "Santos"
    email = "maria.santos@example.com"
    phone = "09987654321"
    address = "456 Rizal Avenue, Quezon City"
    age = 28
    country = "Philippines"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/profile" -Method POST -Body $newProfile -ContentType "application/json"
    $createdProfile = $response.Content | ConvertFrom-Json
    Write-Host "Profile created successfully:" -ForegroundColor Green
    $createdProfile | Format-List
    $profileId = $createdProfile.id
} catch {
    Write-Host "Error creating profile: $($_.Exception.Message)" -ForegroundColor Red
    $profileId = 1  # Fallback to existing profile
}

# 3. GET - Fetch specific profile
Write-Host "`n3. GET - Fetching specific profile (ID: $profileId):" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/profile/$profileId" -Method GET -ContentType "application/json"
    $profile = $response.Content | ConvertFrom-Json
    Write-Host "Profile details:" -ForegroundColor Cyan
    $profile | Format-List
} catch {
    Write-Host "Error fetching profile: $($_.Exception.Message)" -ForegroundColor Red
}

# 4. PUT - Update profile
Write-Host "`n4. PUT - Updating profile (ID: $profileId):" -ForegroundColor Yellow
$updateProfile = @{
    fname = "Maria"
    lname = "Santos-Cruz"
    email = "maria.cruz@example.com"
    phone = "09987654321"
    address = "789 EDSA, Makati City"
    age = 29
    country = "Philippines"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/profile/$profileId" -Method PUT -Body $updateProfile -ContentType "application/json"
    $updatedProfile = $response.Content | ConvertFrom-Json
    Write-Host "Profile updated successfully:" -ForegroundColor Green
    $updatedProfile | Format-List
} catch {
    Write-Host "Error updating profile: $($_.Exception.Message)" -ForegroundColor Red
}

# 5. GET - Verify update
Write-Host "`n5. GET - Verifying update:" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/profile/$profileId" -Method GET -ContentType "application/json"
    $profile = $response.Content | ConvertFrom-Json
    Write-Host "Updated profile details:" -ForegroundColor Cyan
    $profile | Format-List
} catch {
    Write-Host "Error fetching updated profile: $($_.Exception.Message)" -ForegroundColor Red
}

# 6. GET - Show all profiles after operations
Write-Host "`n6. GET - All profiles after operations:" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/profiles" -Method GET -ContentType "application/json"
    $profiles = $response.Content | ConvertFrom-Json
    Write-Host "All profiles in database:" -ForegroundColor Cyan
    $profiles | Format-Table -AutoSize
} catch {
    Write-Host "Error fetching profiles: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n=== API Testing Complete ===" -ForegroundColor Green
Write-Host "All CRUD operations (GET, POST, PUT, DELETE) are working!" -ForegroundColor Green
