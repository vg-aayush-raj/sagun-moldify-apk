# Cup Cost Calculator

A simple Android app to calculate cup manufacturing costs based on raw material and expenses.

## Features

- Calculate raw material cost per cup based on grammage
- Calculate expense cost per cup
- Get total cost per cup (raw material + expenses)
- User-editable values for total expense and cups manufactured
- Real-time calculations
- Mobile-friendly interface

## How to Use the App

1. Enter the **Grammage** (grams per cup) - e.g., 1.1, 1.2, 1.3
2. Enter **Total Expense** (default: ₹10,00,000)
3. Enter **No. of Cups Manufactured** (default: 70,00,000)
4. Click **Calculate** or just type - results update automatically!

## Calculations

- **Raw Material Cost per Cup** = Grammage × ₹0.152 (since 1g = ₹0.152)
- **Expense Cost per Cup** = Total Expense ÷ No. of Cups
- **Total Cost per Cup** = Raw Material Cost + Expense Cost

## Running Locally (Web Browser)

Simply open `index.html` in any web browser!

## Building as Android APK

### Option 1: Using Online Tools (Easiest - No Installation)

1. **Website2APK Builder** (Free, No Account Required)

   - Go to: https://website2apk.com/ or https://appsgeyser.com/
   - Enter the URL where your app is hosted (or upload the files)
   - Set app name: "Cup Cost Calculator"
   - Click "Create App"
   - Download the APK

2. **PWA Builder** (Progressive Web App)
   - Go to: https://www.pwabuilder.com/
   - Upload your files or enter URL
   - Generate Android package

### Option 2: Using Capacitor (More Professional)

1. Install Node.js from https://nodejs.org/

2. Open terminal in this project folder and run:

   ```bash
   npm install -g @capacitor/cli @capacitor/core @capacitor/android
   npx cap init "Cup Cost Calculator" com.moldify.cupcalculator
   npx cap add android
   npx cap copy
   npx cap open android
   ```

3. This will open Android Studio where you can build the APK

### Option 3: Using Apache Cordova

1. Install Node.js and Java JDK

2. Install Cordova:

   ```bash
   npm install -g cordova
   ```

3. Create Cordova project:

   ```bash
   cordova create cupcalc com.moldify.cupcalculator CupCalculator
   cd cupcalc
   cordova platform add android
   ```

4. Copy `index.html`, `styles.css`, and `script.js` to `www/` folder

5. Build APK:
   ```bash
   cordova build android
   ```

### Option 4: PWA (Progressive Web App) - No APK Needed!

Your app is already PWA-ready! Add this to your Android home screen:

1. Open `index.html` in Chrome on Android
2. Tap menu (3 dots)
3. Tap "Add to Home Screen"
4. The app works like a native app!

## Project Structure

```
sagun-moldify-apk/
├── index.html      # Main app interface
├── styles.css      # Styling and mobile responsiveness
├── script.js       # Calculation logic
├── package.json    # Project metadata
└── BUILD.md        # This file
```

## Customization

To change default values, edit these lines in `index.html`:

```html
<input type="number" id="totalExpense" value="1000000" ... />
<input type="number" id="cupsManufactured" value="7000000" ... />
```

To change raw material cost, edit `script.js`:

```javascript
const COST_PER_KG = 152; // Change this value
const COST_PER_GRAM = 0.152; // This will auto-calculate
```

## Support

For issues or questions, please create an issue in the repository.
