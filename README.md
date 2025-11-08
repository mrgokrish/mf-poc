# Banking Microfrontend App

A React Native application demonstrating microfrontend architecture for a banking app.

## Project Structure

```
banking-app/
├── shell-app/                 # Main container app
│   ├── App.js                 # Main app component
│   ├── package.json           # Dependencies
│   ├── metro.config.js        # Metro bundler config
│   └── src/
│       ├── components/
│       │   └── MicrofrontendLoader.js
│       └── services/
│           └── MicrofrontendRegistry.js
├── microfrontends/
│   ├── auth-mf/               # Authentication microfrontend
│   │   └── index.js
│   ├── creditcard-mf/         # Credit card microfrontend
│   │   └── index.js
│   └── shared/                # Shared utilities
│       └── update-service.js
└── mf-registry/               # Microfrontend registry service
    └── registry-service.js
```

## Features

- **Microfrontend Architecture**: Each feature is a separate, loadable module
- **User-specific Content**: Different UI based on user account type (premium vs standard)
- **Hardcoded Authentication**: Two test users with different privileges
- **Hot Updates**: Microfrontends can be updated without app reinstall

## Demo Users

- **Premium User**: user1@bank.com / pass123
- **Standard User**: user2@bank.com / pass456

## Setup

### Prerequisites
- Node.js (version 16 or higher)
- React Native development environment
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. Navigate to the shell-app directory:
   ```bash
   cd banking-app/shell-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Metro bundler:
   ```bash
   npm start
   ```

4. Run on Android:
   ```bash
   npm run android
   ```

5. Run on iOS:
   ```bash
   npm run ios
   ```

## Architecture Benefits

- **Independent Deployments**: Update credit card features without touching auth
- **Team Autonomy**: Different teams can work on different microfrontends
- **Reduced App Store Dependencies**: Feature updates via microfrontend updates
- **A/B Testing**: Easy to deploy different versions to different users

## Key Components

### Shell App
The main container that orchestrates microfrontends using React Navigation.

### Microfrontend Loader
Dynamically loads microfrontend components based on configuration.

### Registry Service
Manages microfrontend versions and provides update capabilities.

### Authentication MF
Handles user login with hardcoded credentials for demo purposes.

### Credit Card MF
Displays credit card information with different features for premium vs standard users.