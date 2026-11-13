import Svg, { Path, Ellipse } from 'react-native-svg';
import { colors } from '@/lib/cafe';

export function SleepingCorgi({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Ellipse cx="21" cy="31" rx="16" ry="2" fill={colors.muted} opacity={0.15} />
      <Path d="M14 18C20 12 34 15 36 23C38 29 33 32 24 32H12Z" fill={colors.orange} />
      <Path d="M28 19C35 20 35 27 29 28C26 28 25 26 26 24" fill={colors.orangeLight} />
      <Path d="M8 20L7 9L16 17L22 11L23 23Z" fill={colors.orange} />
      <Path d="M9 18L9 13L13 18M18 18L21 15L21 20" fill={colors.yellow} />
      <Path d="M6 21C7 17 19 17 23 22C26 28 20 32 13 32C5 32 2 27 6 21Z" fill={colors.orange} />
      <Path d="M13 19L17 19L16 25C22 26 21 31 14 32C7 32 4 29 5 26L11 25Z" fill={colors.white} />
      <Path
        d="M7 23Q9 25 11 23M18 23Q20 25 22 23"
        fill="none"
        stroke={colors.ink}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <Path d="M11 27Q14 25 17 27L14 29Z" fill={colors.ink} />
      <Path d="M21 29C24 27 28 28 28 30C28 32 23 33 20 31" fill={colors.white} />
      <Path
        d="M28 8H32L28 12H32M34 3H38L34 7H38"
        fill="none"
        stroke={colors.ink}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
