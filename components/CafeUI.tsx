import type { ReactNode } from 'react';
import { Image, View, ScrollView, useWindowDimensions } from 'react-native';
import { Typography, Button } from 'heroui-native';
import { Clock3 } from 'lucide-react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, selectFeedback } from '@/lib/cafe';
import { SafeAreaView } from 'react-native-safe-area-context';

export function CorgiMark({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Circle cx="32" cy="32" r="30" fill={colors.orangeLight} />
      <Path
        d="M15 29 18 9 29 23 39 16 51 10 48 32C54 43 43 54 31 54L28 42 17 39 11 32Z"
        fill={colors.orange}
      />
      <Path d="m18 29 11-1 5-6-1 15 8 8-10 7-3-10-10-3-5-7 6 1Z" fill={colors.white} />
      <Circle cx="38" cy="29" r="2" fill={colors.ink} />
      <Path d="m13 30 6-1-3 5Z" fill={colors.ink} />
    </Svg>
  );
}
export function CafeHeader() {
  const { width } = useWindowDimensions();
  return (
    <View className="flex-row items-center justify-between px-6 pt-3 pb-5">
      <View className="flex-row items-center gap-2">
        <CorgiMark />
        <View>
          <Typography weight="bold" style={{ fontSize: 18, letterSpacing: -0.5 }}>
            corgi cafe
          </Typography>
          {width >= 360 ? (
            <Typography className="text-muted" style={{ fontSize: 11 }}>
              Where tech builders meet.
            </Typography>
          ) : null}
        </View>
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
