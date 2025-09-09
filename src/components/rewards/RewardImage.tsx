import React, { memo } from 'react';
import { ImageStyle, StyleSheet, View, Text } from 'react-native';
import { colors, scale } from '../../config/theme';
import { MyImage } from '../common';

type Props = {
  uri?: string;
  initials?: string;
  style?: ImageStyle | ImageStyle[];
};

export const RewardImage = memo(({ uri, initials, style }: Props) => (
  <View style={styles.ring}>
    <View style={styles.wrap}>
      {uri ? (
        <MyImage source={uri} style={[styles.img, style as any]} />
      ) : (
        <View style={[styles.img, styles.placeholder]}>
          <Text style={styles.initials} numberOfLines={1}>
            {initials}
          </Text>
        </View>
      )}
    </View>
  </View>
));

const size = scale(40);

const styles = StyleSheet.create({
  ring: {
    padding: scale(2),
    borderRadius: (size + scale(4)) / 2,
    borderWidth: 1,
    borderColor: colors.imageWrap,
  },
  wrap: {
    width: size,
    height: size,
    borderRadius: size / 2,
    overflow: 'hidden',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  img: { width: '100%', height: '100%' },
  placeholder: {
    backgroundColor: colors.imgPlaceHolder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: colors.initialsText,
    fontWeight: '700',
    fontSize: scale(14),
  },
});
