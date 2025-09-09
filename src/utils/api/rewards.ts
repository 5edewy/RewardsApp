import { apiGet, endpoints } from './client';

export type Reward = {
  id: string | number;
  name: string;
  points: number | null;
  imageUrl?: string;
  amount?: number | null;
};

export type RewardsPage = {
  items: Reward[];
  nextPage: number | null;
  prevPage: number | null;
  total: number | null;
};

type RawPage = {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results?: any[];
  bounties?: any[];
};

const pickImageUrl = (item: any): string | undefined => {
  const primary = typeof item?.image === 'string' && item.image.length > 0 ? item.image : undefined;
  if (primary) return primary;
  const pictures = Array.isArray(item?.pictures) ? item.pictures : [];
  const p0 = pictures[0];
  const first = p0?.image || p0?.url;
  return typeof first === 'string' && first.length > 0 ? first : undefined;
};

const mapToReward = (item: any, idx: number, page: number): Reward => ({
  id: item?.id ?? item?.uuid ?? `${page}-${idx}`,
  name: item?.name ?? item?.title ?? 'Reward',
  points: typeof item?.needed_points === 'number' ? item.needed_points : typeof item?.points === 'number' ? item.points : null,
  imageUrl: pickImageUrl(item),
  amount: typeof item?.amount === 'number' ? item.amount : null,
});

const parsePage = (url?: string | null): number | null => {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/[?&]page=(\d+)/);
  return match ? Number(match[1]) : null;
};

const listFromRaw = (raw: RawPage | any[]): any[] => {
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw?.results)) return raw.results as any[];
  if (Array.isArray(raw?.bounties)) return raw.bounties as any[];
  return [];
};

export const fetchRewardsPage = async (page = 1, limit = 20): Promise<RewardsPage> => {
  const raw = await apiGet<RawPage | any[]>(endpoints.rewards(), { page, limit });
  const source = listFromRaw(raw);
  const items = source.map((it, i) => mapToReward(it, i, page));

  let nextPage = parsePage((raw as RawPage)?.next);
  const prevPage = parsePage((raw as RawPage)?.previous);
  const total = typeof (raw as RawPage)?.count === 'number' ? (raw as RawPage).count! : null;

  if (nextPage == null) {
    const received = items.length;
    if (typeof total === 'number') {
      if (page * limit < total && received > 0) nextPage = page + 1;
    } else if (received === limit) {
      nextPage = page + 1;
    } else {
      nextPage = null;
    }
  }

  return { items, nextPage, prevPage, total };
};
