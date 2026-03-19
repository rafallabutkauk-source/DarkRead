import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppStore } from '../store/useAppStore';
import { useLanguage } from '../hooks/useLanguage';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { LegalNoticeScreen } from '../screens/LegalNoticeScreen';
import { RecordScreen } from '../screens/RecordScreen';
import { UploadScreen } from '../screens/UploadScreen';
import { InsightsScreen } from '../screens/InsightsScreen';
import { LearnScreen } from '../screens/LearnScreen';
import { AnalysisReportScreen } from '../screens/AnalysisReportScreen';
import { ExportScreen } from '../screens/ExportScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { BottomNav } from '../components/BottomNav';
import { colors } from '../constants/theme';

export type RootStackParamList = {
  Onboarding: undefined;
  LegalNotice: undefined;
  Main: undefined;
  AnalysisReport: { audioUri: string; language: string; filename?: string; queueItemId?: string };
  Export: { reportId?: string };
  About: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  const navigation = useNavigation();
  const { tStr } = useLanguage();
  const [activeTab, setActiveTab] = useState<'record' | 'upload' | 'insights' | 'learn'>('record');

  const goToAnalysis = (audioUri: string, language: string = 'en', filename?: string) => {
    (navigation as unknown as { navigate: (a: string, b?: object) => void }).navigate(
      'AnalysisReport',
      { audioUri, language, filename }
    );
  };

  return (
    <View style={mainStyles.shell}>
      <SafeAreaView style={mainStyles.safeTop} edges={['top']}>
        {activeTab === 'record' && <RecordScreen onAnalysis={goToAnalysis} />}
        {activeTab === 'upload' && <UploadScreen />}
        {activeTab === 'insights' && <InsightsScreen />}
        {activeTab === 'learn' && <LearnScreen />}
      </SafeAreaView>
      <BottomNav active={activeTab} onSelect={(id) => setActiveTab(id)} t={tStr} />
    </View>
  );
}

export function RootNavigator() {
  const onboardingComplete = useAppStore((s) => s.onboardingComplete);
  const legalAcceptedAt = useAppStore((s) => s.legalAcceptedAt);
  const hydrate = useAppStore((s) => s.hydrate);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hydrate()
      .then(() => setReady(true))
      .catch(() => setReady(true));
    if (Platform.OS === 'web') {
      const t = setTimeout(() => setReady(true), 1500);
      return () => clearTimeout(t);
    }
  }, [hydrate]);

  if (!ready) {
    return (
      <View style={[styles.loading, Platform.OS === 'web' && styles.loadingWeb]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const showLegal = onboardingComplete && legalAcceptedAt == null;

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}
      >
        {!onboardingComplete ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : showLegal ? (
          <Stack.Screen name="LegalNotice" component={LegalNoticeScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="AnalysisReport" component={AnalysisReportScreen} />
            <Stack.Screen name="Export" component={ExportScreen} />
            <Stack.Screen name="About" component={AboutScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const mainStyles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: colors.background },
  safeTop: { flex: 1 },
});

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingWeb: {
    minHeight: '100%' as const,
  },
});
