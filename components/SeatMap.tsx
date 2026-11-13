import { View } from 'react-native';
import { Button, Typography } from 'heroui-native';
import { DoorOpen, Coffee } from 'lucide-react-native';
import { colors, occupiedSeats, heldSeats } from '@/lib/cafe';
import { SleepingCorgi } from '@/components/SleepingCorgi';
const positions = [
  [12, 20],
  [27, 20],
  [42, 20],
  [57, 20],
  [15, 41],
  [15, 53],
  [15, 65],
  [41, 41],
  [41, 53],
  [41, 65],
  [66, 40],
  [83, 40],
  [66, 59],
  [83, 59],
  [12, 84],
  [27, 84],
  [42, 84],
  [57, 84],
  [66, 77],
  [83, 77],
  [66, 94],
  [83, 94],
  [10, 94],
  [29, 94],
];
export function SeatMap({
  selected,
  held,
  onSelect,
}: {
  selected: number[];
  held: number[];
  onSelect: (seat: number) => void;
}) {
  return (
    <View className="bg-paper rounded-3xl p-3">
      <View style={{ height: 320 }}>
        <View className="absolute top-0 right-2 left-2 flex-row items-center justify-between rounded-xl bg-white px-4 py-3">
          <Typography className="text-muted" style={{ fontSize: 11 }}>
            Coffee counter
          </Typography>
          <Coffee size={16} color={colors.muted} />
        </View>
        <View
          style={{
            position: 'absolute',
            left: 0,
            top: 68,
            bottom: 75,
            width: 4,
            backgroundColor: colors.yellow,
            borderRadius: 4,
          }}
        />
        <View style={{ position: 'absolute', left: '8%', top: '29%' }}>
          <Typography className="text-muted" style={{ fontSize: 11 }}>
            Window bar
          </Typography>
        </View>
        <View
          style={{
            position: 'absolute',
            left: '22%',
            top: '40%',
            width: '12%',
            height: '29%',
            backgroundColor: colors.line,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography
            style={{
              fontSize: 11,
              color: colors.muted,
              transform: [{ rotate: '-90deg' }],
              width: 100,
              textAlign: 'center',
            }}
          >
            Shared table
          </Typography>
        </View>
        <View
          style={{
            position: 'absolute',
            left: '69%',
            top: '44%',
            width: '15%',
            height: '11%',
            borderRadius: 50,
            backgroundColor: colors.line,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: '69%',
            top: '81%',
            width: '15%',
            height: '10%',
            borderRadius: 50,
            backgroundColor: colors.line,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: '8%',
            top: '73%',
            width: '50%',
            height: 14,
            backgroundColor: colors.line,
            borderRadius: 6,
          }}
        />
        {positions.map(([x, y], i) => {
          const id = i + 1;
          const occupied = occupiedSeats.includes(id);
          const isHeld = heldSeats.includes(id) || held.includes(id);
          const isSelected = selected.includes(id);
          return (
            <Button
              key={id}
              isIconOnly
              size="sm"
              isDisabled={occupied || isHeld}
              variant="tertiary"
              accessibilityLabel={`Seat ${id}, ${occupied ? 'occupied' : isHeld ? 'on hold' : isSelected ? 'selected' : 'available'}`}
              accessibilityState={{ selected: isSelected, disabled: occupied || isHeld }}
              onPress={() => onSelect(id)}
              style={{
                position: 'absolute',
                left: `${x - 5}%`,
                top: `${y - 5}%`,
                height: 32,
                width: 32,
                minWidth: 32,
                borderRadius: 9,
                padding: 0,
                opacity: 1,
                backgroundColor: isSelected
                  ? colors.orange
                  : occupied
                    ? colors.occupied
                    : isHeld
                      ? colors.yellow
                      : colors.white,
                borderColor:
                  !occupied && !isHeld
                    ? colors.orange
                    : !occupied
                      ? colors.yellow
                      : colors.occupied,
                borderWidth: 1.5,
              }}
            >
              {occupied ? (
                <SleepingCorgi />
              ) : (
                <Button.Label
                  style={{ fontSize: 11, color: isSelected ? colors.white : colors.ink }}
                >
                  {id}
                </Button.Label>
              )}
            </Button>
          );
        })}
      </View>
      <View className="mt-2 flex-row items-center justify-center gap-1">
        <DoorOpen size={14} color={colors.muted} />
        <Typography style={{ fontSize: 11, color: colors.muted }}>Entrance</Typography>
      </View>
    </View>
  );
}
export function SeatLegend() {
  return (
    <View className="mt-3 flex-row flex-wrap justify-between gap-2">
      {[
        ['Available', colors.white, colors.orange],
        ['Taken', colors.occupied, colors.occupied],
        ['On the way', colors.yellow, colors.yellow],
      ].map(([label, bg, border]) => (
        <View key={label} className="flex-row items-center gap-1.5">
          {label === 'Taken' ? (
            <SleepingCorgi size={20} />
          ) : (
            <View
              style={{
                width: 11,
                height: 11,
                borderRadius: 3,
                backgroundColor: bg,
                borderColor: border,
                borderWidth: 1.5,
              }}
            />
          )}
          <Typography className="text-muted" style={{ fontSize: 11 }}>
            {label}
          </Typography>
        </View>
      ))}
    </View>
  );
}
