import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

export const colors = {
  ink: '#30251E',
  orange: '#FF6600',
  orangeLight: '#FFF0E5',
  yellow: '#F8D96B',
  yellowLight: '#FFF6CF',
  yellowTrack: '#DCC578',
  onOrangeMuted: '#4D2B16',
  paper: '#F8F6F2',
  white: '#FFFFFF',
  muted: '#796D63',
  line: '#E6E0D9',
  occupied: '#E5E0DA',
};
export const selectFeedback = () => {
  void Haptics.selectionAsync();
};
export const successFeedback = () => {
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};
export const errorFeedback = () => {
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
};
export const money = (pence: number) => `£${(pence / 100).toFixed(2)}`;
export type Category =
  | 'Coffee'
  | 'Iced coffee'
  | 'Not coffee'
  | 'Tea'
  | 'Smoothies'
  | 'Baked'
  | 'Lunch'
  | 'Savoury'
  | 'Sweet';
export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: Category;
  ingredients?: string;
};
const rows: [Category, [string, number, string?][]][] = [
  [
    'Coffee',
    [
      ['Single Espresso', 300],
      ['Double Espresso', 370],
      ['Macchiato', 380],
      ['Cortado', 390],
      ['Flat White', 410],
      ['Americano', 370],
      ['Batch Brew', 390],
      ['Cappuccino', 410],
      ['Latte', 430],
      ['Mocha', 490],
    ],
  ],
  [
    'Iced coffee',
    [
      ['Iced Americano', 370],
      ['Iced Flat White', 410],
      ['Iced Latte', 430],
      ['Iced Mocha', 490],
    ],
  ],
  [
    'Not coffee',
    [
      ['Matcha', 470],
      ['Iced Matcha', 470],
      ['Hot Chocolate', 470],
      ['Chai Latte', 470],
      ['Iced Chai Latte', 470],
      ['Babyccino', 150],
    ],
  ],
  [
    'Tea',
    [
      ['Earl Grey', 350],
      ['English Breakfast', 350],
      ['Jasmine Green', 350],
      ['Mint', 350],
    ],
  ],
  [
    'Smoothies',
    [
      ['The Shoreditch', 875, 'Banana, peanut butter, dates, protein, milk'],
      ['Honey Berry', 875, 'Strawberry, banana, yoghurt, honey, protein, milk'],
      ['The Corgi', 875, 'Mango, banana, turmeric, yoghurt, honey, protein, milk'],
    ],
  ],
  [
    'Baked',
    [
      ['Plain Croissant', 350],
      ['Almond Croissant', 390],
      ['Pain au Chocolat', 380],
      ['Miso Cookie', 380],
    ],
  ],
  [
    'Lunch',
    [
      ['Filled Brioche', 875],
      ['Mediterranean Focaccia', 875],
    ],
  ],
  [
    'Savoury',
    [
      ['Sausage Roll', 550],
      ['Mushroom Roll', 550],
    ],
  ],
  [
    'Sweet',
    [
      ['Brownie', 450],
      ['Banana Bread', 450],
      ['Matcha Bread', 450],
    ],
  ],
];
export const menu: MenuItem[] = rows.flatMap(([category, items]) =>
  items.map(([name, price, ingredients]) => ({
    id: name.toLowerCase().replaceAll(' ', '-'),
    name,
    price,
    category,
    ingredients,
  })),
);
export type DrinkOptions = {
  milk: string;
  syrup: string;
  decaf: boolean;
  extraShot: boolean;
  extraMatcha: boolean;
};
export const defaultOptions: DrinkOptions = {
  milk: 'Regular',
  syrup: 'None',
  decaf: false,
  extraShot: false,
  extraMatcha: false,
};
export type CartItem = { key: string; itemId: string; options: DrinkOptions; quantity: number };
export const itemPrice = (row: CartItem) => {
  const item = menu.find((i) => i.id === row.itemId);
  return (
    (item?.price ?? 0) +
    (row.options.milk !== 'Regular' ? 30 : 0) +
    (row.options.syrup !== 'None' ? 50 : 0) +
    (row.options.decaf ? 50 : 0) +
    (row.options.extraShot ? 100 : 0) +
    (row.options.extraMatcha ? 50 : 0)
  );
};
export const optionLabel = (options: DrinkOptions) =>
  [
    options.milk !== 'Regular' ? `${options.milk} milk` : null,
    options.syrup !== 'None' ? `${options.syrup} syrup` : null,
    options.decaf ? 'Decaf' : null,
    options.extraShot ? 'Extra shot' : null,
    options.extraMatcha ? 'Extra matcha' : null,
  ]
    .filter(Boolean)
    .join(' · ') || 'As it comes';
export const occupiedSeats = [1, 2, 4, 5, 7, 8, 10, 12, 15, 17, 18, 20, 21, 24];
export const totalSeats = 24;
export type QueueLevel = 'Quiet' | 'Normal' | 'Busy';
export const queueInfo = {
  Quiet: { minutes: 3, ahead: 2 },
  Normal: { minutes: 6, ahead: 5 },
  Busy: { minutes: 12, ahead: 11 },
};
export type Hold = { seats: number[]; arrivalAt: number; expiresAt: number };
const createDemoHolds = (): Hold[] => {
  const arrivalAt = Date.now() + 15 * 60000;
  return [{ seats: [6, 19], arrivalAt, expiresAt: arrivalAt + 5 * 60000 }];
};
export type CafeOrder = { id: string; items: CartItem[]; total: number; readyAt: number };
type CafeState = {
  hold: Hold | null;
  demoHolds: Hold[];
  usual: CartItem;
  cart: CartItem[];
  order: CafeOrder | null;
  queue: QueueLevel;
  setQueue: (level: QueueLevel) => void;
  reserve: (seats: number[], eta: number) => void;
  cancelHold: () => void;
  expireHold: () => void;
  add: (item: CartItem) => void;
  remove: (key: string) => void;
  setUsual: (item: CartItem) => void;
  placeOrder: () => void;
  orderUsual: () => void;
  clearOrder: () => void;
};
export const useCafe = create<CafeState>()(
  persist(
    (set, get) => ({
      hold: null,
      demoHolds: createDemoHolds(),
      usual: {
        key: 'usual',
        itemId: 'flat-white',
        options: { ...defaultOptions, milk: 'Oat' },
        quantity: 1,
      },
      cart: [],
      order: null,
      queue: 'Normal',
      setQueue: (queue) => set({ queue }),
      reserve: (seats, eta) => {
        const arrivalAt = Date.now() + eta * 60000;
        set({ hold: { seats, arrivalAt, expiresAt: arrivalAt + 5 * 60000 } });
        successFeedback();
      },
      cancelHold: () => {
        set({ hold: null });
        successFeedback();
      },
      expireHold: () => {
        const { hold, demoHolds } = get();
        const now = Date.now();
        const activeDemoHolds = demoHolds.filter((sample) => sample.expiresAt > now);
        if ((hold && hold.expiresAt <= now) || activeDemoHolds.length !== demoHolds.length) {
          set({
            hold: hold && hold.expiresAt > now ? hold : null,
            demoHolds: activeDemoHolds,
          });
        }
      },
      add: (item) => {
        set((s) => ({ cart: [...s.cart, { ...item, key: `${Date.now()}-${s.cart.length}` }] }));
        successFeedback();
      },
      remove: (key) => {
        set((s) => ({ cart: s.cart.filter((i) => i.key !== key) }));
        successFeedback();
      },
      setUsual: (usual) => {
        set({ usual: { ...usual, quantity: 1 } });
        successFeedback();
      },
      placeOrder: () => {
        const { cart, queue } = get();
        if (!cart.length) return;
        set({
          order: {
            id: `C${Date.now().toString().slice(-4)}`,
            items: cart,
            total: cart.reduce((sum, i) => sum + itemPrice(i) * i.quantity, 0),
            readyAt: Date.now() + queueInfo[queue].minutes * 60000,
          },
          cart: [],
        });
        successFeedback();
      },
      orderUsual: () => {
        const { usual, queue } = get();
        set({
          order: {
            id: `C${Date.now().toString().slice(-4)}`,
            items: [usual],
            total: itemPrice(usual),
            readyAt: Date.now() + queueInfo[queue].minutes * 60000,
          },
        });
        successFeedback();
      },
      clearOrder: () => set({ order: null }),
    }),
    {
      name: 'corgi-cafe-preview',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ hold: s.hold, demoHolds: s.demoHolds, usual: s.usual, order: s.order }),
    },
  ),
);
