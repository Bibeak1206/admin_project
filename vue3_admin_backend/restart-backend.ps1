Write-Host "🚀 快速重启后端服务" -ForegroundColor Cyan
Write-Host ""

# 设置 Docker 路径
$env:Path += ";C:\Program Files\Docker\Docker\resources\bin"

# 1. 检查 Docker 引擎
$engineOk = $false
docker ps 2>$null | Out-Null
if ($LASTEXITCODE -eq 0) { $engineOk = $true }

if (-not $engineOk) {
    Write-Host "⏳ Docker 引擎未运行，正在启动..." -ForegroundColor Yellow

    # 启动服务
    Set-Service com.docker.service -StartupType Automatic -ErrorAction SilentlyContinue
    Start-Service com.docker.service -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2

    # 启动 Docker Desktop
    Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"

    # 等待引擎就绪（最多 3 分钟）
    $maxWait = 36
    for ($i = 1; $i -le $maxWait; $i++) {
        Start-Sleep -Seconds 5
        docker ps 2>$null | Out-Null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Docker 引擎就绪！" -ForegroundColor Green
            $engineOk = $true
            break
        }
        Write-Host "   等待中 $i/$maxWait ..."
    }
}

if (-not $engineOk) {
    Write-Host "❌ Docker 引擎启动失败，请手动打开 Docker Desktop" -ForegroundColor Red
    exit 1
}

# 2. 启动后端容器
Set-Location "D:\vue3_admin_backend"
Write-Host ""
Write-Host "⏳ 启动后端容器..." -ForegroundColor Yellow
docker compose up -d 2>&1 | Out-Null
Start-Sleep -Seconds 15

# 3. 验证
docker ps --format "table {{.ID}}\t{{.Image}}\t{{.Status}}\t{{.Names}}"

Write-Host ""
Write-Host "✅ 后端启动完成！现在可以运行 pnpm dev" -ForegroundColor Green
Write-Host "🔗 Swagger: http://127.0.0.1:10086/swagger/index.html"