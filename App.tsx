import React from 'react';
import { View, ActivityIndicator, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
} from '@expo-google-fonts/be-vietnam-pro';
import { AppStateProvider } from './src/context/AppStateContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { Colors } from './src/theme/tokens';

export default function App() {
  const [fontsLoaded] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <StatusBar style="dark" />
        {/* On web desktop preview, frame nicely at mobile width while full-screen on native devices */}
        <View
          style={
            Platform.OS === 'web'
              ? {
                  flex: 1,
                  backgroundColor: '#E5E3DC',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
              : { flex: 1 }
          }
        >
          <View
            style={
              Platform.OS === 'web'
                ? {
                    width: '100%',
                    maxWidth: 420,
                    height: '100%',
                    maxHeight: 880,
                    backgroundColor: Colors.bg,
                    overflow: 'hidden',
                    borderRadius: 24,
                  }
                : { flex: 1 }
            }
          >
            <AppNavigator />
          </View>
        </View>
      </AppStateProvider>
    </SafeAreaProvider>
  );
}
