import React from 'react';
import { View, StyleSheet } from 'react-native';

import { colors, normalizeFontSize, scale } from '../../config/theme';
import { AppButton, AppText } from '../common';

type Props = {
  message: string;
  onRetry?: () => void;
};

export const ListError = ({ message, onRetry }: Props) => (
  <View style={styles.wrap}>
    <AppText style={styles.text}>{message}</AppText>
    {onRetry ? (
      <AppButton textBtn="Retry" onPress={onRetry} style={styles.btn} />
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    paddingVertical: scale(28),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(16),
  },
  text: {
    color: colors.error,
    fontSize: normalizeFontSize(12),
    marginBottom: scale(10),
    textAlign: 'center',
  },
  btn: { width: scale(120), height: scale(36) },
});
