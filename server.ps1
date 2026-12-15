# JP Planner local server - serves this folder at http://localhost:8765 (needed for PWA install + offline mode)
$port = 8765
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$mime = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.json'='application/json';
  '.webmanifest'='application/manifest+json'; '.wasm'='application/wasm'; '.svg'='image/svg+xml'; '.png'='image/png'; '.woff2'='font/woff2'; '.xml'='application/xml' }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$port/")
try { $l.Start() } catch { Start-Process "http://localhost:$port/index.html"; exit }
Start-Process "http://localhost:$port/index.html"
Write-Host "JP Planner running at http://localhost:$port  (close this window to stop)"
while ($l.IsListening) {
  $ctx = $l.GetContext(); $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
  if ($path -eq '') { $path = 'index.html' }
  $file = [IO.Path]::GetFullPath((Join-Path $root $path))
  if ($file.StartsWith($root) -and (Test-Path $file -PathType Leaf)) {
    $bytes = [IO.File]::ReadAllBytes($file); $ext = [IO.Path]::GetExtension($file).ToLower()
    $ctx.Response.ContentType = $(if ($mime[$ext]) { $mime[$ext] } else { 'application/octet-stream' })
    $ctx.Response.ContentLength64 = $bytes.Length; $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else { $ctx.Response.StatusCode = 404 }
  $ctx.Response.Close()
}
