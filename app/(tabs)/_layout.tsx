import { Armchair, Coffee, ShoppingBag } from 'lucide-react-native';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useThemeColor } from 'heroui-native';
import { selectFeedback } from '@/lib/cafe';
export default function TabLayout() {
  const [background, foreground, border, accent, muted] = useThemeColor([
    'background',
    'foreground',
    'border',
    'accent',
    'muted',
  ]);
  return (
    <>
      {/* eslint-disable-next-line react/style-prop-object -- Expo StatusBar.style accepts a string enum, not a view style object. */}
      <StatusBar style="dark" />
      <Tabs
        screenListeners={({ navigation, route }) => ({
          tabPress: () => {
            if (navigation.getState().routes[navigation.getState().index]?.key !== route.key)
              selectFeedback();
          },
        })}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: background },
          tabBarStyle: {
            backgroundColor: background,
            borderTopColor: border,
            height: 78,
            paddingTop: 9,
            paddingBottom: 16,
          },
          tabBarActiveTintColor: accent,
          tabBarInactiveTintColor: muted,
          tabBarLabelStyle: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: foreground },
          headerTintColor: foreground,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Seats',
            tabBarIcon: ({ color, size }) => (
              <Armchair color={color} size={size} strokeWidth={1.8} />
            ),
          }}
        />
        <Tabs.Screen
          name="queue"
          options={{
            title: 'Coffee queue',
            tabBarIcon: ({ color, size }) => <Coffee color={color} size={size} strokeWidth={1.8} />,
          }}
        />
        <Tabs.Screen
          name="order"
          options={{
            title: 'Order ahead',
            tabBarIcon: ({ color, size }) => (
              <ShoppingBag color={color} size={size} strokeWidth={1.8} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
