import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useMemo,
} from 'react';
import { FlatList, RefreshControl, StyleSheet, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { stylesGlobal } from '../assets/styles';
import type { Reward } from '../utils/api/rewards';
import { fetchRewardsPage } from '../utils/api/rewards';
import {
  ListEmpty,
  ListError,
  ListFooter,
  RewardCard,
} from '../components/rewards';
import { useAppSelector } from '../store';
import { colors, scale } from '../config/theme';
import { AppText } from '../components/common';

export const AvailableRewards = () => {
  const collected = useAppSelector(s => s.rewards.collected);

  const [items, setItems] = useState<Reward[]>([]);
  const [page, setPage] = useState(1);
  const [nextPage, setNextPage] = useState<number | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const limit = 20;
  const mounted = useRef(true);
  const lastRequestedPage = useRef<number | null>(null);

  const loadPage = useCallback(
    async (
      targetPage: number,
      mode: 'initial' | 'more' | 'refresh' = 'initial',
    ) => {
      setError(null);
      mode === 'more'
        ? setLoadingMore(true)
        : mode === 'refresh'
        ? setRefreshing(true)
        : setLoading(true);
      try {
        const res = await fetchRewardsPage(targetPage, limit);
        if (!mounted.current) return;
        setPage(targetPage);
        setNextPage(res.nextPage);
        setTotal(res.total ?? null);
        setItems(prev =>
          mode === 'more' ? [...prev, ...res.items] : res.items,
        );
        if (mode !== 'more') lastRequestedPage.current = null;
      } catch (e: any) {
        if (!mounted.current) return;
        setError(e?.message || '');
      } finally {
        if (!mounted.current) return;
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [limit],
  );

  const onRefresh = useCallback(() => loadPage(1, 'refresh'), [loadPage]);

  const onEndReached = useCallback(() => {
    if (loadingMore || !nextPage) return;
    if (lastRequestedPage.current === nextPage) return;
    lastRequestedPage.current = nextPage;
    loadPage(nextPage, 'more');
  }, [loadingMore, nextPage, loadPage]);

  const keyExtractor = useCallback((r: Reward) => String(r.id), []);
  const renderItem = useCallback(
    ({ item }: { item: Reward }) => (
      <RewardCard item={item} isCollected={!!collected[item.id]} />
    ),
    [collected],
  );

  useEffect(() => {
    mounted.current = true;
    loadPage(1, 'initial');
    return () => {
      mounted.current = false;
    };
  }, []);

  const listEmpty = useMemo(
    () =>
      error ? (
        <ListError message={error} onRetry={() => loadPage(1, 'initial')} />
      ) : (
        <ListEmpty loading={loading} message={loading ? undefined : ''} />
      ),
    [error, loading, loadPage],
  );

  return (
    <SafeAreaView
      style={stylesGlobal.container}
      edges={['bottom', 'left', 'right']}
    >
      <View style={styles.counterBar}>
        <AppText style={styles.counterLabel}>{'Items'}</AppText>
        <View style={styles.counterPill}>
          <AppText style={styles.counterText}>
            {items.length}
            {total != null ? ` / ${total}` : ''}
          </AppText>
          {loading && (
            <ActivityIndicator
              size="small"
              color={colors.primary}
              style={{ marginLeft: scale(6) }}
            />
          )}
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={listEmpty}
        ListFooterComponent={() => <ListFooter loading={loadingMore} />}
        contentContainerStyle={styles.content}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.6}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        updateCellsBatchingPeriod={16}
        windowSize={10}
        removeClippedSubviews
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            tintColor={colors.primary}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        contentInsetAdjustmentBehavior="never"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: { paddingBottom: scale(8) },
  counterBar: {
    paddingHorizontal: scale(14),
    paddingVertical: scale(6),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
  },
  counterLabel: {
    color: colors.titleGray,
    fontWeight: '600',
    fontSize: scale(10),
  },
  counterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: scale(999),
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: scale(10),
    paddingVertical: scale(3),
    backgroundColor: colors.infoBar,
  },
  counterText: { color: colors.text, fontWeight: '600', fontSize: scale(10) },
});
