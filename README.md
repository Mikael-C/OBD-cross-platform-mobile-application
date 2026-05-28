# OBD Dashboard App

A modern, cross-platform mobile application built with **React Native**, **Expo**, and **TypeScript** for displaying real-time vehicle telemetry data.

## Features
- **Live Telemetry Dashboard**: Visualizes real-time vehicle metrics (Speed, RPM, Engine Load, Coolant Temperature) using custom animated gauges.
- **WebSocket Integration**: Connects seamlessly to a local `obd_pipeline` WebSocket server to receive live vehicle data at 10Hz.
- **Type-Safe**: Fully migrated to TypeScript for robust, error-free development and excellent IDE autocompletion.
- **Sleek UI**: Dark-mode design system tailored for in-car or dashboard usage.

## Architecture
This app expects to connect to a WebSocket server providing OBD-II JSON telemetry. Ensure that the `obd_pipeline` is running on your local network before starting the app. 

*(Note: If testing on a physical device, update the `WS_URL` in `App.tsx` from `10.11.219.22` to the exact IP address of the machine running the pipeline.)*

## Prerequisites
- Node.js
- Expo CLI

## Installation

1. Navigate to the app directory:
   ```bash
   cd obd_app
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```

## Usage

To start the Expo development server, run:
```bash
npm start
```

From here, you can open the app in:
- **Expo Go** on your physical iOS/Android device
- iOS Simulator (`i`)
- Android Emulator (`a`)
- Web Browser (`w`)
