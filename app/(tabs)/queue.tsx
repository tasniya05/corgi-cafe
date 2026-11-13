import { View } from 'react-native';
import { Typography, Button } from 'heroui-native';
import { Coffee, ArrowUpRight, Clock3 } from 'lucide-react-native';
import { router } from 'expo-router';
import { CafeScreen, Choices, DemoNote, Heading } from '@/components/CafeUI';
import { colors, useCafe, queueInfo, menu, money, itemPrice, optionLabel } from '@/lib/cafe';
const hours = [
  { label: '7', height: 28 },
  { label: '8', height: 68 },
  { label: '9', height: 92 },
  { label: '10', height: 53 },
  { label: '11', height: 36 },
  { label: '12', height: 72 },
  { label: '13', height: 61 },
  { label: '14', height: 30 },
  { label: '15', height: 40 },
  { label: '16', height: 58 },
  { label: '17', height: 78 },
  { label: '18', height: 33 },
];
export default function QueueScreen() {
  const queue = useCafe((s) => s.queue);
  const setQueue = useCafe((s) => s.setQueue);
  const usual = useCafe((s) => s.usual);
  const orderUsual = useCafe((s) => s.orderUsual);
  const info = queueInfo[queue];
  const item = menu.find((i) => i.id === usual.itemId);
  return (
    <CafeScreen>
      <Typography weight="bold" style={{ fontSize: 37, lineHeight: 41, letterSpacing: -1.8 }}>
        Good coffee.{'\n'}Less waiting.
      </Typography>
      <View className="bg-sunshine mt-6 rounded-3xl p-5">
        <View className="flex-row items-center justify-between">
          <Typography weight="bold" style={{ fontSize: 25 }}>
            {queue === 'Busy'
              ? 'A bit of a buzz.'
              : queue === 'Quiet'
                ? 'Nice and quiet.'
                : 'Steady, not hectic.'}
          </Typography>
          <Coffee size={30} color={colors.ink} strokeWidth={1.7} />
        </View>
        <View className="mt-6 mb-3 flex-row items-baseline gap-2">
          <Typography weight="bold" style={{ fontSize: 60, lineHeight: 66, letterSpacing: -3 }}>
            {info.minutes}
          </Typography>
          <Typography weight="semibold">min wait</Typography>
        </View>
        <Typography style={{ fontSize: 13 }}>{info.ahead} orders ahead · demo queue</Typography>
        <View className="mt-5 flex-row gap-1.5">
          {['Quiet', 'Normal', 'Busy'].map((level) => (
            <View
              key={level}
              className="h-2 flex-1 rounded-full"
              style={{ backgroundColor: level === queue ? colors.ink : colors.yellowTrack }}
            />
          ))}
        </View>
        <View className="mt-2 flex-row justify-between">
          {['Quiet', 'Normal', 'Busy'].map((level) => (
            <Typography
              key={level}
              style={{ fontSize: 11 }}
              weight={queue === level ? 'bold' : 'normal'}
            >
              {level}
            </Typography>
          ))}
        </View>
      </View>
      <Heading>Worth ordering ahead?</Heading>
      <View className="flex-row items-start gap-3">
        <Clock3 size={22} color={colors.orange} />
        <Typography className="flex-1" style={{ fontSize: 15, lineHeight: 23 }}>
          {queue === 'Busy'
            ? 'Yes. Get your usual in before you arrive and skip the ordering queue.'
            : queue === 'Quiet'
              ? 'No rush. Order when you arrive, or get your usual in now.'
              : 'Arriving in 5–10 minutes? Order now for a smoother stop.'}
        </Typography>
      </View>
      <View className="border-border mt-5 border-y py-4">
        <Typography className="text-muted mb-2" style={{ fontSize: 12 }}>
          Your usual
        </Typography>
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Typography weight="bold">{item?.name}</Typography>
            <Typography className="text-muted mt-1" style={{ fontSize: 12 }}>
              {optionLabel(usual.options)}
            </Typography>
          </View>
          <Typography weight="semibold">{money(itemPrice(usual))}</Typography>
        </View>
        <Button
          className="mt-4 rounded-xl"
          onPress={() => {
            orderUsual();
            router.push('/order');
          }}
        >
          <Button.Label>Order my usual</Button.Label>
          <ArrowUpRight size={18} color={colors.white} />
        </Button>
      </View>
      <Heading
        right={
          <Typography className="text-muted" style={{ fontSize: 11 }}>
            Sample day
          </Typography>
        }
      >
        The daily rhythm
      </Heading>
      <View className="flex-row items-end gap-1.5" style={{ height: 100 }}>
        {hours.map((h, i) => (
          <View key={h.label} className="flex-1 items-center gap-2">
            <View
              className="w-full rounded-t-md"
              style={{
                height: h.height * 0.75,
                backgroundColor: [2, 5, 10].includes(i) ? colors.orange : colors.line,
              }}
            />
            <Typography style={{ fontSize: 11, color: colors.muted }}>{h.label}</Typography>
          </View>
        ))}
      </View>
      <Typography className="text-muted mt-3" style={{ fontSize: 12 }}>
        Morning commute, lunch, and the journey home.
      </Typography>
      <Heading>Preview cafe conditions</Heading>
      <Choices values={['Quiet', 'Normal', 'Busy']} value={queue} onChange={setQueue} />
      <DemoNote>Sample queue estimates · orders are not sent to the cafe</DemoNote>
    </CafeScreen>
  );
}
