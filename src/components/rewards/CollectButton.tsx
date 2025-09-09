import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { colors, normalizeFontSize, scale } from '../../config/theme';
import { AppText } from '../common';

type Props = { label?: string; onPress?: () => void; disabled?: boolean };

export const CollectButton = ({
  label = 'Collect',
  onPress,
  disabled,
}: Props) => {
  if (disabled) {
    return (
      <View style={styles.collected}>
        <AppText style={styles.collectedText}>{'Collected ✓'}</AppText>
      </View>
    );
  }

  return (
    <Pressable
      android_ripple={{ color: 'rgba(0,0,0,0.06)', borderless: false }}
      onPress={onPress}
      style={styles.shadow}
    >
      <View style={styles.btn}>
        <AppText style={styles.btnText}>{label}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadow: {
    borderRadius: scale(10),
    overflow: 'hidden',
  },
  btn: {
    height: scale(32),
    minWidth: scale(92),
    paddingHorizontal: scale(12),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(10),
    backgroundColor: colors.primary,
  },
  btnText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: normalizeFontSize(13),
  },

  collected: {
    backgroundColor: colors.collectedBackgroundColor,
    borderColor: colors.collectedBorderColor,
    borderWidth: 1,
    paddingHorizontal: scale(10),
    height: scale(32),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(10),
  },
  collectedText: {
    color: colors.primary,
    fontSize: normalizeFontSize(12),
    fontWeight: '600',
  },
});
