import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, normalizeFontSize, scale } from '../../config/theme';
import { AppText } from '../common';

type Props = { loading?: boolean; message?: string };

export const ListEmpty = ({ loading, message }: Props) => (
  <View style={styles.wrap}>
    {loading ? (
      <ActivityIndicator size="small" color={colors.primary} />
    ) : (
      <AppText style={styles.text}>{message || 'No rewards yet'}</AppText>
    )}
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    paddingVertical: scale(28),
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: colors.textSecondary, fontSize: normalizeFontSize(12) },
});
