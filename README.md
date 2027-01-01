# DROPLINE Mobile App

Frontend-only social-commerce UI built with **React Native**, **Expo (SDK 58)**, **TypeScript**, **React Navigation**, **React Native Reanimated**, **React Native SVG**, and **Lucide React Native**.

## Navigation Flow

```text
App Launch
  ↓
Mobile Sign-In ("Sign In In One Tap" — simulated frontend demo login)
  ↓
Main Tabs (Persistent 5-item floating bottom navigation)
  ├── Home
  ├── Reels
  ├── Shop
  ├── Community
  └── Profile
        ↓
Product Detail Screen
```

## Key Highlights

- **Mobile Sign-In:** Warm ivory & coral theme, seamlessly blended fashion editorial hero, `+91` country selector with valid-number checkmark, **Sign In Instantly** CTA, feature tiles (`Shop`, `Create`, `Earn`, `Redeem`), and honest frontend-demo disclaimer.
- **Home:** `DROPLINE` logo & tagline header, `2,450 pts` points badge, notification center, profile avatar, live search across products/creators/Reels with visual search trigger, Stories row (`Your Story`, `New In`, `Best Sellers`, `Offers`, `Creators`, `Community`), swipeable `New Arrivals` banner carousel, 5 category tiles (`Sarees`, `Kurtis`, `Tops`, `Women`, `Men`), `Trending Reels`, and `Top Picks for You` with wishlist toggles.
- **Reels:** Full-screen 9:16 vertical swipeable feed with subtle ambient Ken Burns motion, tap-to-play/pause + progress track, top overlay containing **only** the `DROPLINE` logo and Search icon (no top tabs), right-side action bar (follow, like, share, save, shop, more — no comments), creator caption overlay, and rounded white **Product Panel anchored immediately above the 5-item bottom navigation bar**.
- **Shared 5-Tab Navigation:** Exactly **Home, Reels, Shop, Community, Profile** (no Explore, no central Create button).

## Run Locally

```bash
npm install
npx expo start
```

Type check:

```bash
npx tsc --noEmit
```
