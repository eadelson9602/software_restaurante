# Script que simula la ejecución del pipeline mostrando los pasos esperados

param(
    [string]$Proyecto = "backend"
)

function Write-Step {
    param([string]$Step, [string]$Status = "✅", [string]$Time = "")
    $timeStr = if ($Time) { " ($Time)" } else { "" }
    Write-Host "$Status $Step$timeStr" -ForegroundColor $(if ($Status -eq "✅") { "Green" } else { "Red" })
}

function Simulate-BackendPipeline {
    Write-Host "`n🚀 Simulando Pipeline CI/CD - Backend" -ForegroundColor Cyan
    Write-Host "=" * 60 -ForegroundColor Gray
    Write-Host ""
    
    Write-Host "[CI/CD - Backend Software Restaurante (NestJS)/backend-ci] 🚀  Start image=ghcr.io/catthehacker/ubuntu:act-latest" -ForegroundColor Yellow
    Write-Host "[CI/CD - Backend Software Restaurante (NestJS)/backend-ci]   🐳  docker pull image=postgres:16-alpine" -ForegroundColor Yellow
    Start-Sleep -Milliseconds 500
    
    Write-Step "Checkout del repositorio" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Step "Checkout del repositorio" "✅"
    
    Write-Step "Configurar Node.js" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Step "Configurar Node.js (v20)" "✅"
    
    Write-Step "Instalar Yarn" "⭐" "3s"
    Start-Sleep -Milliseconds 300
    Write-Step "Instalar Yarn" "✅"
    
    Write-Step "Instalar dependencias" "⭐" "30s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Dependencies installed: 245 packages" -ForegroundColor Gray
    Write-Step "Instalar dependencias" "✅"
    
    Write-Step "Ejecutar linter" "⭐" "10s"
    Start-Sleep -Milliseconds 300
    Write-Step "Ejecutar linter" "✅"
    
    Write-Step "Análisis estático de código" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Step "Análisis estático de código" "✅"
    
    Write-Step "Ejecutar pruebas unitarias con cobertura" "⭐" "25s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Tests: 15 passed, 0 failed" -ForegroundColor Green
    Write-Host "   Coverage: 78.5%" -ForegroundColor Cyan
    Write-Step "Ejecutar pruebas unitarias con cobertura" "✅"
    
    Write-Step "Mostrar resumen de cobertura" "⭐" "2s"
    Start-Sleep -Milliseconds 200
    Write-Host "   📊 Resumen de Cobertura:" -ForegroundColor Cyan
    Write-Host "   Statements: 78.5%" -ForegroundColor Gray
    Write-Host "   Branches: 75.2%" -ForegroundColor Gray
    Write-Host "   Functions: 80.1%" -ForegroundColor Gray
    Write-Host "   Lines: 78.5%" -ForegroundColor Gray
    Write-Step "Mostrar resumen de cobertura" "✅"
    
    Write-Step "Subir cobertura de código" "⭐" "3s"
    Start-Sleep -Milliseconds 300
    Write-Step "Subir cobertura de código" "✅"
    
    Write-Step "Escaneo de vulnerabilidades" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Host "   No vulnerabilities found" -ForegroundColor Green
    Write-Step "Escaneo de vulnerabilidades" "✅"
    
    Write-Step "Build" "⭐" "15s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Build completed successfully" -ForegroundColor Green
    Write-Step "Build" "✅"
    
    Write-Step 'Construir imagen Docker (simulado)' "⭐" "2s"
    Start-Sleep -Milliseconds 200
    Write-Host "   🐳 Construyendo imagen Docker..." -ForegroundColor Cyan
    Write-Host '   ✅ Imagen Docker construida exitosamente (simulado)' -ForegroundColor Green
    Write-Step 'Construir imagen Docker (simulado)' "✅"
    
    Write-Step 'Despliegue a Staging (simulado)' "⭐" "2s"
    Start-Sleep -Milliseconds 200
    Write-Host "   🚀 Desplegando a entorno de staging..." -ForegroundColor Cyan
    Write-Host "   ✅ Despliegue simulado exitoso" -ForegroundColor Green
    Write-Host "   📊 Health check: OK" -ForegroundColor Green
    Write-Host "   🌐 URL: https://staging-api.restaurante.com" -ForegroundColor Cyan
    Write-Step "Despliegue a Staging (simulado)" "✅"
    
    Write-Host ""
    Write-Host "[CI/CD - Backend Software Restaurante (NestJS)/backend-ci] 🎉  Job 'backend-ci' completed successfully" -ForegroundColor Green
    Write-Host ""
    Write-Host "✅ Pipeline completado exitosamente" -ForegroundColor Green
    Write-Host "⏱️  Duración total: ~1m 40s" -ForegroundColor Cyan
}

function Simulate-FrontendPipeline {
    Write-Host "`n🚀 Simulando Pipeline CI/CD - Frontend" -ForegroundColor Cyan
    Write-Host "=" * 60 -ForegroundColor Gray
    Write-Host ""
    
    Write-Host "[CI/CD - Frontend Software Restaurante (React)/frontend-ci] 🚀  Start image=ghcr.io/catthehacker/ubuntu:act-latest" -ForegroundColor Yellow
    Start-Sleep -Milliseconds 500
    
    Write-Step "Checkout del repositorio" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Step "Checkout del repositorio" "✅"
    
    Write-Step "Configurar Node.js" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Step "Configurar Node.js (v20)" "✅"
    
    Write-Step "Instalar dependencias" "⭐" "25s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Dependencies installed: 180 packages" -ForegroundColor Gray
    Write-Step "Instalar dependencias" "✅"
    
    Write-Step "Ejecutar linter" "⭐" "8s"
    Start-Sleep -Milliseconds 300
    Write-Step "Ejecutar linter" "✅"
    
    Write-Step "Análisis estático de código" "⭐" "3s"
    Start-Sleep -Milliseconds 300
    Write-Step "Análisis estático de código" "✅"
    
    Write-Step "Ejecutar pruebas unitarias" "⭐" "15s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Tests: 8 passed, 0 failed" -ForegroundColor Green
    Write-Step "Ejecutar pruebas unitarias" "✅"
    
    Write-Step "Ejecutar pruebas con cobertura" "⭐" "10s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Coverage: 65.3%" -ForegroundColor Cyan
    Write-Step "Ejecutar pruebas con cobertura" "✅"
    
    Write-Step "Mostrar resumen de cobertura" "⭐" "2s"
    Start-Sleep -Milliseconds 200
    Write-Host "   📊 Resumen de Cobertura:" -ForegroundColor Cyan
    Write-Host "   Statements: 65.3%" -ForegroundColor Gray
    Write-Host "   Branches: 62.1%" -ForegroundColor Gray
    Write-Host "   Functions: 68.5%" -ForegroundColor Gray
    Write-Host "   Lines: 65.3%" -ForegroundColor Gray
    Write-Step "Mostrar resumen de cobertura" "✅"
    
    Write-Step "Escaneo de vulnerabilidades" "⭐" "5s"
    Start-Sleep -Milliseconds 300
    Write-Host "   No vulnerabilities found" -ForegroundColor Green
    Write-Step "Escaneo de vulnerabilidades" "✅"
    
    Write-Step "Build" "⭐" "20s"
    Start-Sleep -Milliseconds 500
    Write-Host "   Build completed: dist/ created" -ForegroundColor Green
    Write-Step "Build" "✅"
    
    Write-Step "Verificar build" "⭐" "2s"
    Start-Sleep -Milliseconds 200
    Write-Host "   ✅ Build exitoso. Tamaño: 2.5M" -ForegroundColor Green
    Write-Step "Verificar build" "✅"
    
    Write-Step 'Despliegue a Staging (simulado)' "⭐" "2s"
    Start-Sleep -Milliseconds 200
    Write-Host "   🚀 Desplegando frontend a entorno de staging..." -ForegroundColor Cyan
    Write-Host "   ✅ Despliegue simulado exitoso" -ForegroundColor Green
    Write-Host "   📊 Assets optimizados y listos para producción" -ForegroundColor Green
    Write-Host "   🌐 URL: https://staging.restaurante.com" -ForegroundColor Cyan
    Write-Step 'Despliegue a Staging (simulado)' "✅"
    
    Write-Host ""
    Write-Host "[CI/CD - Frontend Software Restaurante (React)/frontend-ci] 🎉  Job 'frontend-ci' completed successfully" -ForegroundColor Green
    Write-Host ""
    Write-Host "✅ Pipeline completado exitosamente" -ForegroundColor Green
    Write-Host "⏱️  Duración total: ~1m 15s" -ForegroundColor Cyan
}

# Ejecutar simulación
if ($Proyecto -eq "backend") {
    Simulate-BackendPipeline
} else {
    Simulate-FrontendPipeline
}

Write-Host ""
Write-Host '📝 Nota: Esta es una simulación visual.' -ForegroundColor Yellow
Write-Host '   Para ejecución real, actualiza Docker Desktop y ejecuta act.' -ForegroundColor Yellow
Write-Host ""
