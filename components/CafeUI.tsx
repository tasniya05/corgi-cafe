import type { ReactNode } from 'react';
import { Image, View, ScrollView, useWindowDimensions } from 'react-native';
import { Typography, Button } from 'heroui-native';
import { Clock3 } from 'lucide-react-native';
import { colors, selectFeedback } from '@/lib/cafe';
import { SafeAreaView } from 'react-native-safe-area-context';

export function CafeHeader() {
  const { width } = useWindowDimensions();
  const logoWidth = Math.min(190, width - 156);
  return (
    <View className="flex-row items-center justify-between px-6 pt-3 pb-5">
      <View className="flex-1 gap-2">
        <Image
          source={require('@/assets/corgi-logo.png')}
          accessibilityLabel="Corgi Cafe"
          resizeMode="contain"
          style={{ width: logoWidth, height: logoWidth * (702 / 2304) }}
        />
        {width >= 360 ? (
          <Typography className="text-muted" style={{ fontSize: 11 }}>
            Where tech builders meet.
          </Typography>
        ) : null}
      </View>
      <View className="bg-paper flex-row items-center gap-1 rounded-full px-3 py-2">
        <Clock3 size={12} color={colors.muted} />
        <Typography style={{ fontSize: 11 }} weight="medium">
          Open 24h
        </Typography>
      </View>
    </View>
  );
}
export function CafeScreen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  return (
    <SafeAreaView edges={['top']} className="bg-background flex-1">
      <CafeHeader />
      {scroll ? (
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 28 }}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        children
      )}
    </SafeAreaView>
  );
}
export function Heading({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <View className="mt-6 mb-3 flex-row items-center justify-between">
      <Typography weight="bold" style={{ fontSize: 19, letterSpacing: -0.5 }}>
        {children}
      </Typography>
      {right}
    </View>
  );
}
export function Choices<T extends string | number>({
  values,
  value,
  onChange,
  label,
}: {
  values: T[];
  value: T;
  onChange: (value: T) => void;
  label?: (value: T) => string;
}) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {values.map((v) => (
        <Button
          key={v}
          size="sm"
          variant={value === v ? 'primary' : 'tertiary'}
          onPress={() => {
            if (value !== v) {
              selectFeedback();
              onChange(v);
            }
          }}
          className="rounded-full"
        >
          <Button.Label style={{ fontSize: 13 }}>{label ? label(v) : String(v)}</Button.Label>
        </Button>
      ))}
    </View>
  );
}
export function DemoNote({
  children = 'Demo availability · not a live cafe feed',
}: {
  children?: string;
}) {
  return (
    <Typography className="text-muted mt-4" style={{ fontSize: 11 }}>
      {children}
    </Typography>
  );
}
