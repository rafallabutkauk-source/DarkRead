import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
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
import { BottomNav } from '../components/BottomNav';

export type RootStackParamList = {
  Onboarding: undefined;
  LegalNotice: undefined;
  Main: undefined;
  AnalysisReport: { audioUri: string; language: string; filename?: string };
  Export: { reportId?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  const navigation = useNavigation();
  const { tStr } = useLanguage();
  const [activeTab, setActiveTab] = useState<'record' | 'upload' | 'insights' | 'learn'>('record');

  const goToAnalysis = (audioUri: string, language: string = 'en', filename?: string) => {
    (navigation as unknown as { navigate: (a: string, b?: object) => void }).navigate('AnalysisReport', { audioUri, language, filename });
  };
  type TabId = 'record' | 'upload' | 'insights' | 'learn';
  const onNav = (tab: string) => setActiveTab(tab as TabId);

  return (
    <>
      {activeTab === 'record' && <RecordScreen onAnalysis={goToAnalysis} onNav={onNav} />}
      {activeTab === 'upload' && <UploadScreen onNav={onNav} />}
      {activeTab === 'insights' && <InsightsScreen onNav={onNav} />}
      {activeTab === 'learn' && <LearnScreen onNav={onNav} />}
      <BottomNav active={activeTab} onSelect={(id) => setActiveTab(id)} t={tStr} />
    </>
  );
}

export function RootNavigator() {
  const onboardingComplete = useAppStore((s) => s.onboardingComplete);
  const legalAcceptedAt = useAppStore((s) => s.legalAcceptedAt);
  const hydrate = useAppStore((s) => s.hydrate);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hydrate().then(() => setReady(true));
  }, [hydrate]);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#c9a227" />
      </View>
    );
  }

  const showLegal = onboardingComplete && legalAcceptedAt == null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#09090c' } }}>
        {!onboardingComplete ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : showLegal ? (
          <Stack.Screen name="LegalNotice" component={LegalNoticeScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="AnalysisReport" component={AnalysisReportScreen} />
            <Stack.Screen name="Export" component={ExportScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: '#09090c',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
