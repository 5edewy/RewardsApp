import { StyleSheet, Dimensions } from 'react-native';
import { colors, scale } from '../../config/theme';

const { width } = Dimensions.get('window');

export const shadowGenerator = (
  elevation: number,
  color = 'rgba(0, 0, 0, 0.7)',
  topShadow = false,
) => {
  return {
    shadowColor: color,
    shadowOffset: {
      width: 0,
      height: Math.round(elevation / 2) * (topShadow ? -1 : 1),
    },
    shadowRadius: elevation / 1.54,
    shadowOpacity: elevation / (elevation * 2),
    elevation,
  };
};

export const stylesGlobal = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  view96: { width: width * 0.96, alignSelf: 'center' },
  medGrayText15: { color: colors.textSecondary, fontSize: scale(15) },
  reqGrayText13: { color: colors.textSecondary, fontSize: scale(13) },
  regBlackText12: { color: colors.text, fontSize: scale(12) },
  regBlackText14: { color: colors.text, fontSize: scale(14) },
});
