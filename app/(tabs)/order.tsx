import { useRef, useState } from 'react';
import {
  View,
  ScrollView,
  FlatList,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Typography, Button, Dialog } from 'heroui-native';
import {
  Coffee,
  Plus,
  Minus,
  ArrowUpRight,
  Check,
  ShoppingBag,
  Trash2,
  Bookmark,
} from 'lucide-react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { CafeScreen, Choices, Heading, DemoNote } from '@/components/CafeUI';
import { SoftHoldContent as OrderDialogContent } from '@/components/SoftHoldContent';
import { SoftHoldPortal as WebOrderDialogPortal } from '@/components/SoftHoldPortal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  colors,
  useCafe,
  menu,
  money,
  itemPrice,
  defaultOptions,
  optionLabel,
  selectFeedback,
  type Category,
  type MenuItem,
  type DrinkOptions,
} from '@/lib/cafe';
const OrderDialogPortal = Platform.OS === 'web' ? WebOrderDialogPortal : Dialog.Portal;

export default function OrderScreen() {
  const usual = useCafe((s) => s.usual);
  const cart = useCafe((s) => s.cart);
  const order = useCafe((s) => s.order);
  const add = useCafe((s) => s.add);
  const remove = useCafe((s) => s.remove);
  const setUsual = useCafe((s) => s.setUsual);
  const placeOrder = useCafe((s) => s.placeOrder);
  const orderUsual = useCafe((s) => s.orderUsual);
  const clearOrder = useCafe((s) => s.clearOrder);
  const [kind, setKind] = useState<'Drinks' | 'Food'>('Drinks');
  const [category, setCategory] = useState<Category>('Coffee');
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [options, setOptions] = useState<DrinkOptions>({ ...defaultOptions });
  const [quantity, setQuantity] = useState(1);
  const [basketOpen, setBasketOpen] = useState(false);
  const menuRef = useRef<FlatList<MenuItem>>(null);
  const isWeb = Platform.OS === 'web';
  const [saved, setSaved] = useState(false);
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const categories: Category[] =
    kind === 'Drinks'
      ? ['Coffee', 'Iced coffee', 'Not coffee', 'Tea', 'Smoothies']
      : ['Baked', 'Lunch', 'Savoury', 'Sweet'];
  const total = cart.reduce((sum, row) => sum + itemPrice(row) * row.quantity, 0);
  const count = cart.reduce((sum, row) => sum + row.quantity, 0);
  const usualItem = menu.find((i) => i.id === usual.itemId);
  const isDrink =
    editing &&
    ['Coffee', 'Iced coffee', 'Not coffee'].includes(editing.category) &&
    editing.id !== 'babyccino';
  const isCoffee = editing && ['Coffee', 'Iced coffee'].includes(editing.category);
  const isMatcha = editing?.name.includes('Matcha');
  const openItem = (item: MenuItem) => {
    setEditing(item);
    setOptions({ ...defaultOptions });
    setQuantity(1);
    setSaved(false);
  };
  const draft = { key: 'draft', itemId: editing?.id ?? '', options, quantity };
  const update = <K extends keyof DrinkOptions>(key: K, value: DrinkOptions[K]) => {
    selectFeedback();
    setOptions({ ...options, [key]: value });
  };
  const cartRows = cart.map((row) => (
    <Animated.View
      key={row.key}
      entering={FadeIn}
      exiting={FadeOut}
      className="border-border flex-row items-center gap-2 border-b py-3"
    >
      <View className="flex-1">
        <Typography weight="semibold" style={{ fontSize: 14 }}>
          {row.quantity} × {menu.find((item) => item.id === row.itemId)?.name}
        </Typography>
        <Typography className="text-muted mt-1" style={{ fontSize: 12 }}>
          {optionLabel(row.options)}
        </Typography>
      </View>
      <Typography style={{ fontSize: 13 }}>{money(itemPrice(row) * row.quantity)}</Typography>
      <Button
        size="sm"
        isIconOnly
        variant="ghost"
        accessibilityLabel={`Remove ${menu.find((item) => item.id === row.itemId)?.name}`}
        onPress={() => remove(row.key)}
      >
        <Trash2 size={16} color={colors.muted} />
      </Button>
    </Animated.View>
  ));
  return (
    <CafeScreen scroll={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <FlatList
          ref={menuRef}
          data={menu.filter((item) => item.category === category)}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              <Typography
                weight="bold"
                style={{ fontSize: 37, lineHeight: 41, letterSpacing: -1.8 }}
              >
                On your way?{'\n'}Coffee’s a tap away.
              </Typography>
              {order ? (
                <View className="bg-sunshine mt-5 rounded-2xl p-4">
                  <View className="flex-row items-center gap-2">
                    <Check size={20} color={colors.ink} />
                    <Typography weight="bold">Preview order {order.id}</Typography>
                  </View>
                  <Typography className="mt-2" style={{ fontSize: 13 }}>
                    Estimated ready time:{' '}
                    {new Date(order.readyAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Typography>
                  <Typography className="mt-1" style={{ fontSize: 12 }}>
                    Not sent to the cafe. No payment taken.
                  </Typography>
                  <View className="mt-3 flex-row items-center justify-between">
                    <Typography weight="bold">{money(order.total)}</Typography>
                    <Button size="sm" variant="ghost" onPress={clearOrder}>
                      <Button.Label>Dismiss</Button.Label>
                    </Button>
                  </View>
                </View>
              ) : null}
              <View className="bg-accent mt-5 rounded-2xl p-5">
                <View className="mb-4 flex-row items-center justify-between">
                  <Typography style={{ color: colors.ink, fontSize: 13 }}>Your usual</Typography>
                  <Coffee size={25} color={colors.ink} strokeWidth={1.7} />
                </View>
                <Typography
                  weight="bold"
                  style={{ color: colors.ink, fontSize: 26, letterSpacing: -0.8 }}
                >
                  {usualItem?.name}
                </Typography>
                <Typography className="mt-1" style={{ color: colors.onOrangeMuted, fontSize: 13 }}>
                  {optionLabel(usual.options)} · {money(itemPrice(usual))}
                </Typography>
                <Button className="mt-5 rounded-xl bg-white" onPress={orderUsual}>
                  <Button.Label style={{ color: colors.ink }}>Order my usual</Button.Label>
                  <ArrowUpRight size={18} color={colors.ink} />
                </Button>
              </View>
              <DemoNote>Preview orders only · no payment or cafe notification</DemoNote>
              {isWeb && cart.length > 0 ? (
                <View>
                  <Heading>Your order</Heading>
                  {cartRows}
                  <View className="mt-4 flex-row justify-between">
                    <Typography weight="bold">Total</Typography>
                    <Typography weight="bold">{money(total)}</Typography>
                  </View>
                </View>
              ) : null}
              <Heading>Something else?</Heading>
              <Choices
                values={['Drinks', 'Food']}
                value={kind}
                onChange={(value) => {
                  setKind(value);
                  setCategory(value === 'Drinks' ? 'Coffee' : 'Baked');
                }}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, paddingTop: 16, paddingBottom: 12 }}
              >
                {categories.map((c) => (
                  <Button
                    key={c}
                    size="sm"
                    variant={category === c ? 'secondary' : 'ghost'}
                    onPress={() => {
                      if (category !== c) {
                        selectFeedback();
                        setCategory(c);
                      }
                    }}
                    className="rounded-full"
                  >
                    <Button.Label style={{ fontSize: 12 }}>{c}</Button.Label>
                  </Button>
                ))}
              </ScrollView>
            </>
          }
          renderItem={({ item }) => (
            <View className="border-border flex-row items-center gap-3 border-b py-4">
              <View className="flex-1">
                <Typography weight="medium" style={{ fontSize: 15 }}>
                  {item.name}
                </Typography>
                {item.ingredients ? (
                  <Typography className="text-muted mt-1" style={{ fontSize: 12, lineHeight: 18 }}>
                    {item.ingredients}
                  </Typography>
                ) : null}
              </View>
              <Typography weight="semibold" style={{ fontSize: 14 }}>
                {money(item.price)}
              </Typography>
              <Button
                isIconOnly
                size="sm"
                variant="secondary"
                className="rounded-full"
                accessibilityLabel={`Add ${item.name}`}
                onPress={() => openItem(item)}
              >
                <Plus size={17} color={colors.ink} />
              </Button>
            </View>
          )}
          ListFooterComponent={
            <Typography className="text-muted mt-5" style={{ fontSize: 11, lineHeight: 17 }}>
              Please ask the team about allergens and ingredients. Availability may vary throughout
              the day.
            </Typography>
          }
        />
        {cart.length ? (
          <View className="border-border bg-background border-t px-6 py-3">
            {isWeb ? (
              <View className="mb-2 flex-row justify-between">
                <Typography style={{ fontSize: 13 }}>
                  {count} {count === 1 ? 'item' : 'items'}
                </Typography>
                <Typography weight="bold" style={{ fontSize: 13 }}>
                  {money(total)}
                </Typography>
              </View>
            ) : null}
            <Button
              className="rounded-xl"
              onPress={() => {
                if (isWeb) {
                  placeOrder();
                  menuRef.current?.scrollToOffset({ offset: 0, animated: false });
                } else {
                  setBasketOpen(true);
                }
              }}
            >
              <ShoppingBag color={colors.ink} size={18} />
              <Button.Label>
                {isWeb
                  ? 'Confirm preview order'
                  : `${count} ${count === 1 ? 'item' : 'items'} · Review order · ${money(total)}`}
              </Button.Label>
            </Button>
          </View>
        ) : null}
      </KeyboardAvoidingView>
      <Dialog
        isOpen={editing !== null}
        onOpenChange={(value) => {
          if (!value) setEditing(null);
        }}
      >
        <OrderDialogPortal
          hostName={isWeb ? 'cafe-order-item' : undefined}
          style={
            isWeb ? { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 } : undefined
          }
        >
          <Dialog.Overlay />
          <OrderDialogContent
            testID="order-item-dialog"
            className="rounded-3xl p-5"
            isSwipeable={isWeb ? false : undefined}
            style={isWeb ? { width: Math.min(420, width - 40), alignSelf: 'center' } : undefined}
          >
            {isWeb ? (
              <View className="flex-row items-center justify-between gap-3">
                <Dialog.Title className="flex-1">{editing?.name}</Dialog.Title>
                <Dialog.Close accessibilityLabel="Close item options" />
              </View>
            ) : (
              <>
                <Dialog.Close />
                <Dialog.Title className="pr-8">{editing?.name}</Dialog.Title>
              </>
            )}
            <ScrollView
              testID="order-item-body"
              style={{
                maxHeight: isWeb
                  ? Math.max(40, height - insets.top - insets.bottom - 260)
                  : height * 0.45,
              }}
              contentContainerStyle={{ paddingTop: 16, paddingBottom: 8 }}
            >
              {editing?.ingredients ? (
                <Typography className="text-muted mb-4" style={{ fontSize: 13 }}>
                  {editing.ingredients}
                </Typography>
              ) : null}
              {isDrink ? (
                <>
                  <Typography weight="semibold" className="mb-3">
                    Milk
                  </Typography>
                  <Choices
                    values={['Regular', 'Oat', 'Almond', 'Coconut', 'Soya']}
                    value={options.milk}
                    onChange={(value) => setOptions({ ...options, milk: value })}
                  />
                  <Typography className="text-muted mt-2 mb-5" style={{ fontSize: 11 }}>
                    Alternative milk +£0.30
                  </Typography>
                  <Typography weight="semibold" className="mb-3">
                    Syrup · +£0.50
                  </Typography>
                  <Choices
                    values={['None', 'Caramel', 'Sugar cane', 'Vanilla']}
                    value={options.syrup}
                    onChange={(value) => setOptions({ ...options, syrup: value })}
                  />
                  {isCoffee ? (
                    <View className="mt-4 gap-2">
                      {(
                        [
                          { key: 'decaf', label: 'Decaf shot', price: 50 },
                          { key: 'extraShot', label: 'Extra shot', price: 100 },
                        ] as const
                      ).map((extra) => (
                        <Button
                          key={extra.key}
                          variant={options[extra.key] ? 'secondary' : 'tertiary'}
                          onPress={() => update(extra.key, !options[extra.key])}
                        >
                          <Button.Label>
                            {extra.label} · +{money(extra.price)}
                          </Button.Label>
                          {options[extra.key] ? (
                            <Check size={16} color={colors.ink} />
                          ) : (
                            <Plus size={16} color={colors.ink} />
                          )}
                        </Button>
                      ))}
                    </View>
                  ) : null}
                  {isMatcha ? (
                    <Button
                      className="mt-4"
                      variant={options.extraMatcha ? 'secondary' : 'tertiary'}
                      onPress={() => update('extraMatcha', !options.extraMatcha)}
                    >
                      <Button.Label>Extra matcha · +£0.50</Button.Label>
                      {options.extraMatcha ? (
                        <Check size={16} color={colors.ink} />
                      ) : (
                        <Plus size={16} color={colors.ink} />
                      )}
                    </Button>
                  ) : null}
                </>
              ) : null}
              <View className="mt-5 flex-row items-center justify-between">
                <Typography weight="semibold">Quantity</Typography>
                <View className="flex-row items-center gap-3">
                  <Button
                    isIconOnly
                    size="sm"
                    variant="tertiary"
                    isDisabled={quantity === 1}
                    accessibilityLabel="Decrease quantity"
                    onPress={() => {
                      selectFeedback();
                      setQuantity(quantity - 1);
                    }}
                  >
                    <Minus size={17} color={colors.ink} />
                  </Button>
                  <Typography weight="bold">{quantity}</Typography>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="tertiary"
                    accessibilityLabel="Increase quantity"
                    onPress={() => {
                      selectFeedback();
                      setQuantity(quantity + 1);
                    }}
                  >
                    <Plus size={17} color={colors.ink} />
                  </Button>
                </View>
              </View>
            </ScrollView>
            <View className="mt-4 gap-2" style={isWeb ? { flexShrink: 0 } : undefined}>
              <Button
                onPress={() => {
                  add(draft);
                  setEditing(null);
                }}
              >
                <Button.Label>Add to order · {money(itemPrice(draft) * quantity)}</Button.Label>
              </Button>
              {kind === 'Drinks' ? (
                <Button
                  variant="ghost"
                  onPress={() => {
                    setUsual(draft);
                    setSaved(true);
                  }}
                >
                  <Bookmark size={16} color={colors.ink} />
                  <Button.Label>
                    {saved ? 'Saved as your usual' : 'Make this my usual'}
                  </Button.Label>
                </Button>
              ) : null}
            </View>
          </OrderDialogContent>
        </OrderDialogPortal>
      </Dialog>
      {!isWeb ? (
        <Dialog isOpen={basketOpen} onOpenChange={setBasketOpen}>
          <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content className="rounded-3xl p-5">
              <Dialog.Close />
              <Dialog.Title>Your order</Dialog.Title>
              <ScrollView
                style={{ maxHeight: height * 0.45 }}
                contentContainerStyle={{ paddingTop: 16 }}
              >
                {cart.length ? (
                  cartRows
                ) : (
                  <View className="items-center gap-3 py-8">
                    <ShoppingBag size={32} color={colors.muted} />
                    <Typography>Your next coffee starts here.</Typography>
                    <Button variant="secondary" onPress={() => setBasketOpen(false)}>
                      <Button.Label>Browse the menu</Button.Label>
                    </Button>
                  </View>
                )}
              </ScrollView>
              <View className="mt-5 gap-3">
                <View className="flex-row justify-between">
                  <Typography weight="bold">Total</Typography>
                  <Typography weight="bold">{money(total)}</Typography>
                </View>
                <Typography className="text-muted" style={{ fontSize: 12 }}>
                  Preview only. This won’t place a real order.
                </Typography>
                <Button
                  isDisabled={!cart.length}
                  onPress={() => {
                    placeOrder();
                    setBasketOpen(false);
                  }}
                >
                  <Button.Label>Confirm preview order</Button.Label>
                </Button>
              </View>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog>
      ) : null}
    </CafeScreen>
  );
}
