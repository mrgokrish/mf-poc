import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

// Import microfrontends statically for demo
// In production, these would be loaded dynamically from URLs
import AuthMicrofrontend from '../../microfrontends/auth-mf/index';
import CreditCardMicrofrontend from '../../microfrontends/creditcard-mf/index';

const MICROFRONTEND_COMPONENTS = {
  auth: AuthMicrofrontend,
  creditcard: CreditCardMicrofrontend,
};

const MicrofrontendLoader = ({ microfrontendConfig, ...props }) => {
  const [MicrofrontendComponent, setMicrofrontendComponent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!microfrontendConfig) return;

    const loadMicrofrontend = async () => {
      try {
        setLoading(true);
        
        // For demo, load from static map
        // In production: const module = await import(microfrontendConfig.bundleUrl);
        const Component = MICROFRONTEND_COMPONENTS[microfrontendConfig.name];
        
        if (Component) {
          setMicrofrontendComponent(() => Component);
          setError(null);
        } else {
          throw new Error('Component not found');
        }
      } catch (err) {
        console.error('Failed to load microfrontend:', err);
        setError('Failed to load component');
      } finally {
        setLoading(false);
      }
    };

    loadMicrofrontend();
  }, [microfrontendConfig]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error: {error}</Text>
      </View>
    );
  }

  return MicrofrontendComponent ? <MicrofrontendComponent {...props} /> : null;
};

export default MicrofrontendLoader;