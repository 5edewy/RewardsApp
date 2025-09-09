import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Reward } from '../utils/api/rewards';

type RewardsState = {
  collected: Record<string | number, Reward>;
};

const initialState: RewardsState = {
  collected: {},
};

const rewardsSlice = createSlice({
  name: 'rewards',
  initialState,
  reducers: {
    COLLECT_REWARD: (state, action: PayloadAction<Reward>) => {
      const r = action.payload;
      state.collected[r.id] = r;
    },
    RESET: () => initialState,
  },
});

export const { COLLECT_REWARD, RESET } = rewardsSlice.actions;
export const rewardsReducer = rewardsSlice.reducer;
