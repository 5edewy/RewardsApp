import React, { memo } from 'react';
import { Text, TextProps } from 'react-native';

export const AppText = memo(({ children, ...rest }: TextProps) => (
  <Text allowFontScaling={false} {...rest}>
    {children}
  </Text>
));
