import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors } from '../constants/theme';

type Props = { isActive?: boolean };

export function VoiceOrb({ isActive }: Props) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!isActive) return;
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.15, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.95, duration: 800, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [isActive, pulse]);

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.orb, styles.orbOuter, { transform: [{ scale: pulse }] }]} />
      <View style={[styles.orb, styles.orbMid]} />
      <View style={[styles.orb, styles.orbInner]}>
        <View style={styles.mic} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center', height: 180 },
  orb: { position: 'absolute', borderRadius: 999 },
  orbOuter: { width: 140, height: 140, backgroundColor: 'rgba(255,59,59,0.15)', borderWidth: 1, borderColor: colors.accent },
  orbMid: { width: 100, height: 100, backgroundColor: 'rgba(255,59,59,0.25)' },
  orbInner: { width: 60, height: 60, backgroundColor: colors.accent },
  mic: { width: 24, height: 36, borderRadius: 12, backgroundColor: colors.background, alignSelf: 'center', marginTop: 12 },
});
