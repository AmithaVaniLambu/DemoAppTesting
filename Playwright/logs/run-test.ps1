Set-Location "c:\Users\amitha.lambu\Downloads\Playwright\Playwright"
$env:PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = "1"
npx playwright test tests/Adjqutyremoveitemsfromcart.spec.ts --project=chromium --reporter=line