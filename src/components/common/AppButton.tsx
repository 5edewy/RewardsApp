import React, { memo } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { colors, normalizeFontSize, scale } from '../../config/theme';
import { AppText } from './AppText';

type Props = {
  style?: ViewStyle | ViewStyle[];
  disabled?: boolean;
  spinnerColor?: string;
  loading?: boolean;
  onPress?: () => void;
  textBtn?: string;
  styleBtnText?: any;
};

export const AppButton = memo(
  ({
    style,
    disabled,
    spinnerColor = colors.white,
    loading,
    onPress,
    textBtn,
    styleBtnText,
  }: Props) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        disabled={disabled || loading}
        onPress={disabled ? undefined : onPress}
        style={[
          styles.loginButton,
          style,
          disabled && { backgroundColor: colors.disabled },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={spinnerColor} size="small" />
        ) : (
          <AppText style={[styles.btnText, styleBtnText]}>{textBtn}</AppText>
        )}
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  loginButton: {
    borderRadius: scale(7),
    backgroundColor: colors.primary,
    height: scale(45),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  btnText: {
    color: colors.white,
    fontSize: normalizeFontSize(14),
  },
});
