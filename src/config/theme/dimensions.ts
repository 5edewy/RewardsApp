import { Dimensions, Platform, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');

const guidelineBaseWidth = 350;
const guidelineBaseHeight = 680;

const scaleWidth = width / guidelineBaseWidth;

const [shortDimension, longDimension] =
  width < height ? [width, height] : [height, width];

export const scale = (size: number) =>
  (shortDimension / guidelineBaseWidth) * size;

export function normalizeFontSize(size: number) {
  const newSize = size * scaleWidth;
  return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 1;
}

export const verticalScale = (size: number) =>
  (longDimension / guidelineBaseHeight) * size;

export const calculateWidth = (target = 375) => width * (target / 375);

export const calculateWidthRatio = (target: number, parent = 375) =>
  ((target / parent) * 100.0).toString() + '%';

export const calcHeight = (target = 812) => height * (target / 812);

export const moderateScale = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export const isIOS = Platform.OS === 'ios';
