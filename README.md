
# Corgi Cafe ☕

> **Your next stop. Your favourite spot.**
> A companion app for Corgi Cafe in Shoreditch: check for a free seat, see how long the coffee queue is, and order ahead, all before you walk through the door.

Made at the [AI After 5](https://luma.com/aiafter5-vp68) Corgi Cafe hackathon in London, built with [Bilt](https://bilt.me).

---

## The problem

You're on your way to Corgi Cafe to work or meet someone. Two questions:

1. **Will there be somewhere to sit?**
2. **How long will I be stuck in the coffee queue?**

Right now, you only find out when you get there.

## The solution

Three tabs, one for each part of the trip.

### 🪑 Seats: find your spot
- A floor plan of the cafe's 24 seats, with the coffee counter and entrance marked
- Taken seats show a **sleeping corgi** 💤
- Pick up to 4 free seats and tell the cafe you're **on your way** (arriving in 5, 10, 15 or 20 minutes)
- Your seats go on a **soft hold**: a heads-up, not a booking, that expires 5 minutes after your arrival time
- See how many other people are on their way

### ☕ Coffee queue: good coffee, less waiting
- The current wait time (Quiet, Normal or Busy) and how many orders are ahead of you
- A clear answer to *"Is it worth ordering ahead?"*
- **"The daily rhythm"** chart, showing the morning commute, lunch and evening rush
- One tap to **order your usual**

### 🛍️ Order ahead: coffee's a tap away
- The full Corgi Cafe menu with prices: coffee, iced coffee, matcha and chai, tea, smoothies (including *The Corgi*: mango, banana and turmeric), pastries, lunch, and savoury and sweet bakes
- Make your drink your own: oat, almond, coconut or soya milk; caramel, vanilla or sugar cane syrup; decaf; an extra shot; extra matcha
- **Save any drink as your usual** for one-tap reorders
- A basket with a running total and an **estimated ready time** based on the queue

> ⚠️ **Prototype:** seat availability, queue times and orders are demo data. Orders are not sent to the cafe and no payment is taken. Holds and your usual are saved on your device only.

---

## Try it

You'll need Node.js 20.19.4 or later.

```sh
git clone https://github.com/tasniya05/corgi-cafe.git
cd corgi-cafe
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone, or press `w` to open it in your browser.

It also works as an installable web app (PWA):

```sh
npm run build:pwa
```

---

## Tech stack

| | |
|---|---|
| **App** | React Native 0.88 + Expo SDK 58, TypeScript |
| **Navigation** | Expo Router (tabs) |
| **State** | Zustand, persisted with AsyncStorage |
| **UI** | HeroUI Native, Uniwind (Tailwind), Lucide icons, Reanimated |
| **Feel** | Expo Haptics for taps, confirmations and errors |
| **Web** | React Native Web + Workbox service worker (PWA) |

## Project structure

```
app/
  (tabs)/
    index.tsx        # Seats: seat map and soft holds
    queue.tsx        # Coffee queue: wait times and daily rhythm
    order.tsx        # Order ahead: menu, customisation, basket
  _layout.tsx        # Fonts, theme, install prompt
components/
  SeatMap.tsx        # Cafe floor plan and seat legend
  SleepingCorgi.tsx  # The corgi that marks taken seats
  CafeUI.tsx         # Header, screen layout and shared UI
lib/
  cafe.ts            # Menu, prices, queue levels and app state
```

---

## What's next

- Connect seats and the queue to real data from the cafe
- Send orders to the counter and take payment
- Notify you when your coffee is ready

---

Built by [tasniya05](https://github.com/tasniya05) ✨
