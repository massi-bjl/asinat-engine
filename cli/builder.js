const fs = require('fs');
const path = require('path');

// Paths
const FRAMEWORK_PATH = path.join(__dirname, '../framework/mynative.js');
const USER_APP_PATH = path.join(__dirname, '../user_app/app.js');
const ANDROID_ASSETS_PATH = path.join(__dirname, '../AndroidApp/app/src/main/assets/index.html');

console.log("⚙️  MyNative Builder Starting...");

try {
    // Read Source
    const frameworkCode = fs.readFileSync(FRAMEWORK_PATH, 'utf8');
    const userCode = fs.readFileSync(USER_APP_PATH, 'utf8');

    // Combine into HTML Bundle
    const finalBundle = `
    <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>body { margin: 0; padding: 0; background-color: #ffffff; }</style>
            <script>
                // --- FRAMEWORK ---
                ${frameworkCode}

                // --- USER APP ---
                window.onload = function() {
                    try {
                        ${userCode}
                    } catch(e) {
                        MyNative.toast("Error: " + e.message);
                    }
                }
            </script>
        </head>
        <body></body>
    </html>`;

    // Create Directory if missing
    const dir = path.dirname(ANDROID_ASSETS_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    // Write File
    fs.writeFileSync(ANDROID_ASSETS_PATH, finalBundle);
    console.log(`✅ Bundle built successfully at ${ANDROID_ASSETS_PATH}`);

} catch (err) {
    console.error("❌ Build Failed:", err.message);
    process.exit(1); // Exit with error code so GitHub knows it failed
}