import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, scale } from '../../config/theme';

type Props = { loading?: boolean };

export const ListFooter = ({ loading }: Props) => {
  if (!loading) return null;
  return (
    <View style={styles.wrap}>
      <ActivityIndicator size="small" color={colors.primary} />
    </View>
  );
};
const styles = StyleSheet.create({ wrap: { paddingVertical: scale(12) } });
