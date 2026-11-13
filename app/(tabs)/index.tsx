import { useState, useEffect } from 'react';
import { AppState, View, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Dialog, Typography } from 'heroui-native';
import { ArrowUpRight, Users, Clock3, Check, Armchair } from 'lucide-react-native';
import { router } from 'expo-router';
import { CafeScreen, Choices, DemoNote, Heading } from '@/components/CafeUI';
import { SeatMap, SeatLegend } from '@/components/SeatMap';
import { SoftHoldPortal } from '@/components/SoftHoldPortal';
import { SoftHoldContent } from '@/components/SoftHoldContent';
import {
  colors,
  useCafe,
  queueInfo,
  selectFeedback,
  errorFeedback,
  occupiedSeats,
  totalSeats,
} from '@/lib/cafe';
export default function SeatsScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const dialogBodyMaxHeight = Math.max(80, height - insets.top - insets.bottom - 224);
  const storedHold = useCafe((s) => s.hold);
  const demoHolds = useCafe((s) => s.demoHolds);
  const reserve = useCafe((s) => s.reserve);
  const cancelHold = useCafe((s) => s.cancelHold);
  const expireHold = useCafe((s) => s.expireHold);
  const queue = useCafe((s) => s.queue);
  const [selected, setSelected] = useState<number[]>([]);
  const [eta, setEta] = useState(15);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const refresh = () => {
      setNow(Date.now());
      expireHold();
    };
    refresh();
    const timer = setInterval(refresh, 10000);
    const expirations = [...demoHolds, ...(storedHold ? [storedHold] : [])]
      .map((active) => active.expiresAt)
      .filter((expiresAt) => expiresAt > Date.now());
    const expirationTimer = expirations.length
      ? setTimeout(refresh, Math.max(0, Math.min(...expirations) - Date.now()) + 1)
      : undefined;
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => {
      clearInterval(timer);
      clearTimeout(expirationTimer);
      subscription.remove();
    };
  }, [expireHold, storedHold, demoHolds]);
  const hold = storedHold && storedHold.expiresAt > now ? storedHold : null;
  const activeHolds = [
    ...demoHolds.filter((sample) => sample.expiresAt > now),
    ...(hold ? [hold] : []),
  ];
  const held = [...new Set(activeHolds.flatMap((active) => active.seats))];
  const incoming = held.length;
  const available = totalSeats - new Set([...occupiedSeats, ...held]).size;
  const toggle = (id: number) => {
    if (hold) return;
    setError('');
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
      selectFeedback();
    } else if (selected.length < 4) {
      setSelected([...selected, id]);
      selectFeedback();
    } else {
      setError('Choose up to 4 seats.');
      errorFeedback();
    }
  };
  return (
    <CafeScreen>
      <View className="mb-5">
        <Typography weight="bold" style={{ fontSize: 37, lineHeight: 41, letterSpacing: -1.8 }}>
          Your next stop.{'\n'}Your favourite spot.
        </Typography>
      </View>
      <View className="bg-orange-soft flex-row items-center justify-between rounded-2xl p-4">
        <View className="flex-row items-baseline gap-2">
          <Typography
            style={{ fontSize: 38, lineHeight: 44, color: colors.ink, letterSpacing: -1.5 }}
            weight="bold"
          >
            {available}
          </Typography>
          <View>
            <Typography weight="semibold" style={{ fontSize: 15 }}>
              seats available
            </Typography>
            <Typography className="text-muted" style={{ fontSize: 12 }}>
              of {totalSeats} · demo availability
            </Typography>
          </View>
        </View>
        <Armchair size={31} color={colors.orange} strokeWidth={1.7} />
      </View>
      <Heading
        right={
          <Typography style={{ fontSize: 12, color: colors.muted }}>
            {hold ? 'Your seats are on hold' : 'Tap a free seat'}
          </Typography>
        }
      >
        Find your spot
      </Heading>
      <SeatMap selected={selected} held={held} onSelect={toggle} />
      <SeatLegend />
      <View className="bg-sunshine mt-5 flex-row items-center gap-3 rounded-xl px-4 py-3">
        <Users size={21} color={colors.ink} />
        <Typography className="flex-1" style={{ fontSize: 13, lineHeight: 19 }} weight="medium">
          {incoming === 0
            ? 'No one on their way'
            : `${incoming} ${incoming === 1 ? 'person on their way' : 'people on their way'}`}
        </Typography>
      </View>
      {error ? (
        <Typography className="mt-3" style={{ fontSize: 13, color: colors.ink }}>
          {error}
        </Typography>
      ) : null}
      {hold ? (
        <View className="mt-4 gap-2">
          <View className="flex-row items-center gap-2">
            <Check size={18} color={colors.orange} />
            <Typography weight="semibold" style={{ fontSize: 14 }}>
              Seat{hold.seats.length === 1 ? '' : 's'} {hold.seats.join(', ')} on soft hold
            </Typography>
          </View>
          <Typography className="text-muted" style={{ fontSize: 12 }}>
            Arriving in {Math.max(0, Math.ceil((hold.arrivalAt - now) / 60000))} min · expires at{' '}
            {new Date(hold.expiresAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Typography>
          <Button
            variant="secondary"
            onPress={() => {
              cancelHold();
              setSelected([]);
            }}
          >
            <Button.Label>Cancel my hold</Button.Label>
          </Button>
        </View>
      ) : (
        <View>
          <Button
            testID="start-soft-hold"
            className="mt-4 rounded-xl"
            isDisabled={!selected.length}
            onPress={() => setOpen(true)}
          >
            <Button.Label>
              {selected.length
                ? `I'm on my way · ${selected.length} ${selected.length === 1 ? 'seat' : 'seats'}`
                : 'Choose a seat to soft hold'}
            </Button.Label>
            <ArrowUpRight size={18} color={colors.ink} />
          </Button>
        </View>
      )}
      <DemoNote>Illustrative layout · demo availability · holds aren’t guaranteed</DemoNote>
      <View className="border-border mt-6 flex-row items-center justify-between border-t pt-4">
        <View className="flex-row items-center gap-2">
          <Clock3 size={18} color={colors.orange} />
          <View>
            <Typography weight="semibold" style={{ fontSize: 14 }}>
              Coffee queue: {queue.toLowerCase()}
            </Typography>
            <Typography className="text-muted" style={{ fontSize: 12 }}>
              About {queueInfo[queue].minutes} min to your coffee
            </Typography>
          </View>
        </View>
        <Button
          isIconOnly
          variant="ghost"
          accessibilityLabel="Check coffee queue"
          onPress={() => router.push('/queue')}
        >
          <ArrowUpRight color={colors.ink} size={22} />
        </Button>
      </View>
      <Dialog isOpen={open} onOpenChange={setOpen}>
        <SoftHoldPortal style={{ paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }}>
          <Dialog.Overlay />
          <SoftHoldContent
            testID="soft-hold-dialog"
            isSwipeable={false}
            className="rounded-3xl p-5"
            style={{ width: Math.min(420, width - 40), alignSelf: 'center' }}
          >
            <View className="mb-3 flex-row items-center justify-between gap-3">
              <Dialog.Title className="flex-1">See you soon.</Dialog.Title>
              <Dialog.Close testID="close-soft-hold" accessibilityLabel="Close soft hold" />
            </View>
            <ScrollView
              testID="soft-hold-body"
              style={{ maxHeight: dialogBodyMaxHeight }}
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator
            >
              <Dialog.Description>
                Seat{selected.length === 1 ? '' : 's'} {selected.join(', ')} · a heads-up, not a
                guaranteed reservation.
              </Dialog.Description>
              <Typography weight="semibold" className="mt-5 mb-3">
                Arriving in
              </Typography>
              <Choices
                values={[5, 10, 15, 20]}
                value={eta}
                onChange={setEta}
                label={(v) => `${v} min`}
              />
              <Typography className="text-muted mt-4" style={{ fontSize: 12 }}>
                Your hold expires 5 minutes after your arrival time. This preview is not shared with
                the cafe.
              </Typography>
            </ScrollView>
            <Button
              testID="confirm-soft-hold"
              onPress={() => {
                reserve(selected, eta);
                setOpen(false);
                setSelected([]);
              }}
            >
              <Button.Label>
                Soft hold {selected.length === 1 ? 'my seat' : 'our seats'}
              </Button.Label>
            </Button>
          </SoftHoldContent>
        </SoftHoldPortal>
      </Dialog>
    </CafeScreen>
  );
}
