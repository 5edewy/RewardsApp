# Rewards App

- React Native + TypeScript app using the community CLI
- Lists available rewards from HelloAgain API and lets users collect them

Run

- yarn install
- iOS: cd ios && pod install
- yarn start
- yarn ios or yarn android

Tech

- React Native, TypeScript, React Navigation
- Redux Toolkit + React‑Redux hooks
- Axios, react‑native‑fast‑image
- Theme helpers: scale, normalized fonts

Structure

- App: `src/app.tsx`
- Navigation: `src/navigation/AppNavigator.tsx`
- Screens: `src/screens/AvailableRewards.tsx`, `src/screens/CollectedRewards.tsx`
- Store: `src/store/rewardsSlice.ts`, `src/store/index.ts`
- API: `src/utils/api/client.ts`, `src/utils/api/rewards.ts`
- Components: `src/components/rewards/*`, `src/components/common/*`
- Theme: `src/config/theme/*`
- Styles: `src/assets/styles/*`

Flow

- AvailableRewards: loads page 1 (limit=20), appends on end, refresh resets
- Collect: dispatches `COLLECT_REWARD`, item becomes collected (CTA hidden)
- CollectedRewards: shows collected items

API

- Base: `https://staging.helloagain.at/api/v1/clients/5189/`
- Endpoint: `bounties/`
- Fetch: `fetchRewardsPage(page, limit)` → `{ items, nextPage, prevPage, total }`
- Mapping: name, needed_points (0 → Free), image rule:
  - use `image`; else first `pictures[0].image || pictures[0].url`; else initials in UI

Redux

- State: `collected: Record<id, Reward>`
- Action: `COLLECT_REWARD`
- Store: `src/store/index.ts` with typed hooks

## Screenshots

> iOS (left) • Android (right)

### 1- Rewards List (original)

<table>
  <tr>
    <td><img src="docs/screens/ios/rewardlist_ios.png" width="280"/></td>
    <td><img src="docs/screens/android/rewardlist_an.png" width="280"/></td>
  </tr>
</table>

### 2- Rewards List (Collected)

<table>
  <tr>
    <td><img src="docs/screens/ios/rewardcollected_ios.png" width="280"/></td>
    <td><img src="docs/screens/android/rewardcollected_an.png" width="280"/></td>
  </tr>
</table>

### 3- Collected Rewards List

<table>
  <tr>
    <td><img src="docs/screens/ios/collectedlist_ios.png" width="280"/></td>
    <td><img src="docs/screens/android/collectedlist_an.png" width="280"/></td>
  </tr>
</table>
