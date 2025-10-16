# Database Setup Script for Smart Dine
# This script creates and seeds the database

$schemaFile = "server\database\schema.sql"
$seedFile = "server\database\seed.sql"

Write-Host "Setting up Smart Dine Database..." -ForegroundColor Green

# Execute schema file
Write-Host "`nCreating database schema..." -ForegroundColor Yellow
Get-Content $schemaFile | mysql -u root
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Schema created successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to create schema" -ForegroundColor Red
    exit 1
}

# Execute seed file
Write-Host "`nSeeding database with sample data..." -ForegroundColor Yellow
Get-Content $seedFile | mysql -u root
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Database seeded successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to seed database" -ForegroundColor Red
    exit 1
}

Write-Host "`n✓ Database setup complete!" -ForegroundColor Green
Write-Host "`nYou can now use the following credentials to login:" -ForegroundColor Cyan
Write-Host "  Admin: admin@smartdine.com / password123" -ForegroundColor White
Write-Host "  Customer: john@example.com / password123" -ForegroundColor White

