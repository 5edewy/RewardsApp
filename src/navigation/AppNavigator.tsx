import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AvailableRewards, CollectedRewards } from '../screens';
import { colors, scale } from '../config/theme';
import { Pressable } from 'react-native';
import { AppText } from '../components/common';

export type RootStackParamList = {
  AvailableRewards: undefined;
  CollectedRewards: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerTitleAlign: 'left',
      headerShadowVisible: false,
      headerStyle: { backgroundColor: colors.background },
      headerTitleStyle: {
        fontWeight: '700',
        color: colors.text,
        fontSize: scale(11),
      },
      contentStyle: { backgroundColor: colors.background },
      animation: 'slide_from_right',
    }}
  >
    <Stack.Screen
      name="AvailableRewards"
      component={AvailableRewards}
      options={({ navigation }) => ({
        title: 'Rewards',
        headerRight: () => (
          <Pressable
            hitSlop={8}
            onPress={() => navigation.navigate('CollectedRewards')}
            style={{ paddingHorizontal: scale(8), paddingVertical: scale(6) }}
          >
            <AppText style={{ color: colors.primary, fontWeight: '700' }}>
              {'Collected'}
            </AppText>
          </Pressable>
        ),
      })}
    />
    <Stack.Screen
      name="CollectedRewards"
      component={CollectedRewards}
      options={{ title: 'Collected' }}
    />
  </Stack.Navigator>
);
