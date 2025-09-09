import React, { memo, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import FastImage, { FastImageProps } from 'react-native-fast-image';
import { colors, scale } from '../../config/theme';

export interface MyImageProps extends Omit<FastImageProps, 'source'> {
  containerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorTextStyle?: StyleProp<TextStyle>;
  source: any;
}

export const MyImage = memo(
  ({ source, containerStyle, style, ...restProps }: MyImageProps) => {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const normalizedSource =
      typeof source === 'string' ? { uri: source } : source;
    const invalid =
      !normalizedSource ||
      (normalizedSource.uri !== undefined && !normalizedSource.uri);

    return (
      <View style={[styles.container, containerStyle]}>
        {hasError || invalid ? (
          <View
            style={[
              styles.image,
              style as any,
              { backgroundColor: colors.imgPlaceHolder },
            ]}
          />
        ) : (
          <FastImage
            source={normalizedSource}
            style={[styles.image, style as any]}
            resizeMode={FastImage.resizeMode.cover}
            onLoadStart={() => {
              setIsLoading(true);
              setHasError(false);
            }}
            onLoadEnd={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
            {...restProps}
          />
        )}
        {isLoading && !hasError ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        ) : null}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  loaderContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: scale(50), height: scale(50) },
});
