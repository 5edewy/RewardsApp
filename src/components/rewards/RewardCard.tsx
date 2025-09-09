import React, { memo, useCallback, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, normalizeFontSize, scale } from '../../config/theme';
import { Reward } from '../../utils/api/rewards';
import { useAppDispatch } from '../../store';
import { COLLECT_REWARD } from '../../store/rewardsSlice';
import { RewardImage, CollectButton } from '.';
import { AppText } from '../common';
import { shadowGenerator } from '../../assets/styles';

type Props = { item: Reward; isCollected?: boolean; onPress?: () => void };

export const RewardCard = memo(({ item, isCollected, onPress }: Props) => {
  const dispatch = useAppDispatch();
  const handleCollect = useCallback(() => {
    if (!isCollected) dispatch(COLLECT_REWARD(item));
  }, [dispatch, item, isCollected]);

  const initials = useMemo(() => {
    const n = (item.name || '').trim();
    if (!n) return '';
    const p = n.split(/\s+/).filter(Boolean);
    return (p[0]?.[0] + (p[1]?.[0] || p[0]?.[1] || '')).toUpperCase();
  }, [item.name]);

  const pointsLabel =
    item.points === 0
      ? 'Free'
      : item.points != null
      ? `${item.points} pts`
      : '—';

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.card, isCollected && styles.cardCollected]}
      onPress={onPress}
    >
      <RewardImage uri={item.imageUrl} initials={initials} />
      <View style={styles.center}>
        <AppText style={styles.title} numberOfLines={1}>
          {item.name}
        </AppText>
        <View style={styles.row}>
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>{pointsLabel}</AppText>
          </View>
        </View>
      </View>
      {isCollected ? (
        <View style={styles.statusPill}>
          <AppText style={styles.statusText}>{'Collected'}</AppText>
        </View>
      ) : (
        <CollectButton onPress={handleCollect} />
      )}
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    ...shadowGenerator(0.5, 'rgba(0,0,0,0.05)'),
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scale(7),
    paddingHorizontal: scale(12),
    marginHorizontal: scale(12),
    marginVertical: scale(4),
    backgroundColor: colors.white,
    borderRadius: scale(10),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
  },
  cardCollected: { opacity: 0.85 },
  center: { flex: 1, marginHorizontal: scale(12) },
  title: {
    color: colors.text,
    fontSize: normalizeFontSize(13),
    fontWeight: '600',
  },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: scale(2) },
  badge: {
    backgroundColor: colors.badgeBg,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    paddingHorizontal: scale(7),
    paddingVertical: scale(2),
    borderRadius: scale(999),
  },
  badgeText: {
    color: colors.badgeText,
    fontSize: normalizeFontSize(10),
    fontWeight: '700',
  },
  statusPill: {
    height: scale(26),
    paddingHorizontal: scale(10),
    borderRadius: scale(999),
    backgroundColor: colors.collectedBackgroundColor,
    borderWidth: 1,
    borderColor: colors.collectedBorderColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    color: colors.primary,
    fontSize: normalizeFontSize(10),
    fontWeight: '700',
  },
});
