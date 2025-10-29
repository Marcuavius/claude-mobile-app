# Text Formatter Mobile App

A simple React Native mobile app that allows you to format text with various styling options and copy it to your clipboard.

## Features

- **Bold**: Make your text bold
- **Italic**: Italicize your text
- **Capitalize All**: Convert all text to uppercase
- **Underline**: Add underline to your text
- **Copy to Clipboard**: Copy the formatted text with one tap

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
   - Scan the QR code with Expo Go app (Android)
   - Scan the QR code with Camera app (iOS)

Or run on a simulator:
```bash
npm run android  # For Android emulator
npm run ios      # For iOS simulator (macOS only)
npm run web      # For web browser
```

## How to Use

1. Tap the formatting buttons at the top to toggle different text styles:
   - **Bold**: Makes text appear bold
   - **Italic**: Makes text appear italic
   - **CAPS**: Converts all text to uppercase
   - **Underline**: Adds underline to text

2. Type or paste your text in the text input area

3. Tap "Copy to Clipboard" to copy the formatted text

4. Active formatting buttons will be highlighted in blue

## Technologies Used

- React Native
- Expo
- expo-clipboard

## Project Structure

```
.
├── App.js              # Main app component with text formatter
├── package.json        # Project dependencies
└── README.md          # This file
```
