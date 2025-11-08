# Event Management System - Share Preparation Script
# This script prepares your project for sharing with friends

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Event Management System - Packager  " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Get current directory
$projectRoot = "C:\Users\SANDY\Desktop\sridhar\event-management-mern"
$desktopPath = "C:\Users\SANDY\Desktop"
$shareFolderName = "event-management-system-share"
$shareFolder = Join-Path $desktopPath $shareFolderName
$zipFile = Join-Path $desktopPath "event-management-system.zip"

Write-Host "📁 Project Location: $projectRoot" -ForegroundColor Yellow
Write-Host ""

# Ask user what they want to do
Write-Host "What would you like to do?" -ForegroundColor Green
Write-Host "1. Create clean copy (remove node_modules, .env files)"
Write-Host "2. Create ZIP file for sharing"
Write-Host "3. Both (Clean + ZIP)"
Write-Host "4. Show project info"
Write-Host ""

$choice = Read-Host "Enter your choice (1-4)"

function Remove-NodeModules {
    Write-Host "`n🧹 Cleaning node_modules folders..." -ForegroundColor Yellow
    
    $backendNodeModules = Join-Path $shareFolder "backend\node_modules"
    $frontendNodeModules = Join-Path $shareFolder "frontend\node_modules"
    
    if (Test-Path $backendNodeModules) {
        Remove-Item $backendNodeModules -Recurse -Force
        Write-Host "   ✓ Removed backend/node_modules" -ForegroundColor Green
    }
    
    if (Test-Path $frontendNodeModules) {
        Remove-Item $frontendNodeModules -Recurse -Force
        Write-Host "   ✓ Removed frontend/node_modules" -ForegroundColor Green
    }
}

function Remove-EnvFiles {
    Write-Host "`n🔐 Removing .env files..." -ForegroundColor Yellow
    
    $backendEnv = Join-Path $shareFolder "backend\.env"
    $frontendEnv = Join-Path $shareFolder "frontend\.env"
    
    if (Test-Path $backendEnv) {
        Remove-Item $backendEnv -Force
        Write-Host "   ✓ Removed backend/.env" -ForegroundColor Green
    }
    
    if (Test-Path $frontendEnv) {
        Remove-Item $frontendEnv -Force
        Write-Host "   ✓ Removed frontend/.env" -ForegroundColor Green
    }
}

function Remove-Uploads {
    Write-Host "`n🖼️  Cleaning uploads folder..." -ForegroundColor Yellow
    
    $uploadsFolder = Join-Path $shareFolder "backend\uploads"
    
    if (Test-Path $uploadsFolder) {
        Get-ChildItem $uploadsFolder | Remove-Item -Force
        Write-Host "   ✓ Cleaned backend/uploads" -ForegroundColor Green
    }
}

function Create-CleanCopy {
    Write-Host "`n📦 Creating clean copy..." -ForegroundColor Cyan
    
    # Remove existing share folder if exists
    if (Test-Path $shareFolder) {
        Write-Host "   Removing existing share folder..." -ForegroundColor Yellow
        Remove-Item $shareFolder -Recurse -Force
    }
    
    # Copy project
    Write-Host "   Copying project files..." -ForegroundColor Yellow
    Copy-Item -Path $projectRoot -Destination $shareFolder -Recurse
    Write-Host "   ✓ Project copied" -ForegroundColor Green
    
    # Clean up
    Remove-NodeModules
    Remove-EnvFiles
    Remove-Uploads
    
    Write-Host "`n✅ Clean copy created at:" -ForegroundColor Green
    Write-Host "   $shareFolder" -ForegroundColor White
}

function Create-ZipFile {
    Write-Host "`n📦 Creating ZIP file..." -ForegroundColor Cyan
    
    # Remove existing zip if exists
    if (Test-Path $zipFile) {
        Remove-Item $zipFile -Force
    }
    
    # Create zip
    if (Test-Path $shareFolder) {
        Compress-Archive -Path $shareFolder -DestinationPath $zipFile
        Write-Host "   ✓ ZIP file created" -ForegroundColor Green
        
        $zipSize = (Get-Item $zipFile).Length / 1MB
        Write-Host "`n✅ ZIP file created:" -ForegroundColor Green
        Write-Host "   Location: $zipFile" -ForegroundColor White
        Write-Host "   Size: $([math]::Round($zipSize, 2)) MB" -ForegroundColor White
    } else {
        Write-Host "   ❌ Share folder not found. Create clean copy first!" -ForegroundColor Red
    }
}

function Show-ProjectInfo {
    Write-Host "`n📊 Project Information:" -ForegroundColor Cyan
    Write-Host "================================" -ForegroundColor Cyan
    
    # Count files
    $totalFiles = (Get-ChildItem $projectRoot -Recurse -File | Measure-Object).Count
    $jsFiles = (Get-ChildItem $projectRoot -Recurse -Filter *.js | Measure-Object).Count
    $cssFiles = (Get-ChildItem $projectRoot -Recurse -Filter *.css | Measure-Object).Count
    
    Write-Host "Total Files: $totalFiles" -ForegroundColor White
    Write-Host "JavaScript Files: $jsFiles" -ForegroundColor White
    Write-Host "CSS Files: $cssFiles" -ForegroundColor White
    
    # Check node_modules
    $backendNodeModules = Join-Path $projectRoot "backend\node_modules"
    $frontendNodeModules = Join-Path $projectRoot "frontend\node_modules"
    
    if (Test-Path $backendNodeModules) {
        $backendSize = (Get-ChildItem $backendNodeModules -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
        Write-Host "Backend node_modules: $([math]::Round($backendSize, 2)) MB" -ForegroundColor Yellow
    }
    
    if (Test-Path $frontendNodeModules) {
        $frontendSize = (Get-ChildItem $frontendNodeModules -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
        Write-Host "Frontend node_modules: $([math]::Round($frontendSize, 2)) MB" -ForegroundColor Yellow
    }
    
    Write-Host "`n📋 Key Files:" -ForegroundColor Cyan
    $keyFiles = @(
        "README.md",
        "SETUP_GUIDE.md",
        "SHARING_INSTRUCTIONS.md",
        "backend\package.json",
        "frontend\package.json"
    )
    
    foreach ($file in $keyFiles) {
        $filePath = Join-Path $projectRoot $file
        if (Test-Path $filePath) {
            Write-Host "   ✓ $file" -ForegroundColor Green
        } else {
            Write-Host "   ✗ $file (missing)" -ForegroundColor Red
        }
    }
}

# Execute based on choice
switch ($choice) {
    "1" {
        Create-CleanCopy
        Write-Host "`n💡 Next step: Zip the folder manually or run option 2" -ForegroundColor Cyan
    }
    "2" {
        Create-ZipFile
        Write-Host "`n💡 Share the ZIP file via email, Google Drive, or WeTransfer" -ForegroundColor Cyan
    }
    "3" {
        Create-CleanCopy
        Create-ZipFile
        
        Write-Host "`n🎉 All done!" -ForegroundColor Green
        Write-Host "`n📤 Ready to share:" -ForegroundColor Cyan
        Write-Host "   1. Email (if under 25MB)" -ForegroundColor White
        Write-Host "   2. Google Drive: drive.google.com" -ForegroundColor White
        Write-Host "   3. WeTransfer: wetransfer.com" -ForegroundColor White
        Write-Host "   4. Dropbox: dropbox.com" -ForegroundColor White
    }
    "4" {
        Show-ProjectInfo
    }
    default {
        Write-Host "`n❌ Invalid choice!" -ForegroundColor Red
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
