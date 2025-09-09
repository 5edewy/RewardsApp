import React, { useCallback } from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { stylesGlobal } from '../assets/styles';
import { useAppSelector } from '../store';
import type { Reward } from '../utils/api/rewards';
import { RewardCard } from '../components/rewards';
import { scale } from '../config/theme';

export const CollectedRewards = () => {
  const collectedMap = useAppSelector(s => s.rewards.collected);
  const items = Object.values(collectedMap);

  const keyExtractor = useCallback((r: Reward) => String(r.id), []);
  const renderItem = useCallback(
    ({ item }: { item: Reward }) => <RewardCard item={item} isCollected />,
    [],
  );

  return (
    <SafeAreaView style={stylesGlobal.container}>
      <FlatList
        contentContainerStyle={styles.content}
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({ content: { paddingVertical: scale(6) } });
