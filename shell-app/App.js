import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MicrofrontendLoader from './src/components/MicrofrontendLoader';
import { MicrofrontendRegistry } from './src/services/MicrofrontendRegistry';

const Stack = createStackNavigator();

export default function App() {
  const [microfrontends, setMicrofrontends] = useState({});
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load microfrontend registry
    MicrofrontendRegistry.loadRegistry().then(setMicrofrontends);
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Auth">
            {(props) => (
              <MicrofrontendLoader
                {...props}
                microfrontendConfig={microfrontends.auth}
                onUserLogin={setUser}
              />
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="CreditCard">
            {(props) => (
              <MicrofrontendLoader
                {...props}
                microfrontendConfig={microfrontends.creditcard}
                user={user}
                onLogout={() => setUser(null)}
              />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}