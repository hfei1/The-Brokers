# AI Voice Shipment Project

A voice-enabled shipment app built with Expo, React Native, and Zustand.

## Prerequisites

- **Node.js** (LTS recommended)
- **npm** or **yarn**
- **Expo CLI** (install globally with `npm install -g expo-cli`)
- **Git** (to clone the repository)
- **Expo Go** app (for running on a physical device, available on iOS and Android)

## Getting Started

### 1. Clone the Repository

```sh
git clone <your-repo-url>
cd frontend
```

### 2. Install Dependencies

```sh
npm install --legacy-peer-deps
# or
yarn install --legacy-peer-deps
```

> **Note:** If you see an error about `import.meta` when running on web, run:
> ```sh
> npm install zustand@4.4.0
> ```
> Then restart the server.

## Running the App

### For Web

```sh
npx expo start --web
```
- Open the provided local URL in your browser to preview the app.

### For Mobile (iOS/Android)

```sh
npx expo start
```
- Scan the QR code printed in the terminal using the Expo Go app on your device.

## Making and Testing Changes

1. Make your code changes in the project files.
2. The app should hot-reload changes automatically. If not, stop and restart the app using the commands above.
3. Manually test your changes by interacting with the app in your browser or on your device.

## Troubleshooting

- **App not loading on device:**
  - Make sure your device and computer are on the same network, or use the tunnel option in Expo CLI.
- **Dependencies not found:**
  - Run `npm install --legacy-peer-deps` or `yarn install --legacy-peer-deps` again.
- **import.meta error on web:**
  - Run `npm install zustand@4.4.0` and restart the server.

## Project Structure

- `app/` - Main application screens and navigation
- `components/` - Reusable UI components
- `constants/` - Theme, color, and mock data constants
- `store/` - Zustand stores for state management
- `types/` - TypeScript type definitions
- `utils/` - Utility functions

---

For further help, please open an issue or contact the maintainer.
