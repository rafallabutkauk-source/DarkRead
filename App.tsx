import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import { IBMPlexMono_400Regular } from '@expo-google-fonts/ibm-plex-mono';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { initSentry } from './src/observability/initSentry';

initSentry();

export default function App() {
  const [fontsLoaded] = useFonts({
    DMSerifDisplay_400Regular,
    IBMPlexMono_400Regular,
  });
  const [webFallback, setWebFallback] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const t = setTimeout(() => setWebFallback(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const showApp = fontsLoaded || (Platform.OS === 'web' && webFallback);

  if (!showApp) {
    return (
      <View style={[styles.loading, Platform.OS === 'web' && styles.loadingWeb]}>
        <ActivityIndicator size="large" color="#e85d4c" />
        <StatusBar style="light" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={[styles.root, Platform.OS === 'web' && styles.rootWeb]}>
        <StatusBar style="light" />
        <RootNavigator />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  rootWeb: {
    minHeight: '100%' as const,
  },
  loading: {
    flex: 1,
    backgroundColor: '#07070c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingWeb: {
    minHeight: '100%' as const,
  },
});
