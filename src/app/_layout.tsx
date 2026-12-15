import { Fredoka_600SemiBold, useFonts } from '@expo-google-fonts/fredoka';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { FirstRun } from '@/kit/Intro';
import { prefsStore } from '@/kit/prefs';
import { KitRoot } from '@/kit/Root';
import { useTheme } from '@/kit/theme';
import { brand } from '@/brand';
import { Flame } from '@/components/Flame';

SplashScreen.preventAutoHideAsync().catch(() => {});
const usePrefs = prefsStore('loopday', 20);

function Shell() {
  const { c } = useTheme();
  const onboarded = usePrefs((s) => s.onboarded);
  const header = { headerShown: true, headerTintColor: c.text, headerStyle: { backgroundColor: c.bg }, headerShadowVisible: false } as const;
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <FirstRun
        show={!onboarded}
        onDone={() => usePrefs.getState().setOnboarded()}
        title="One tap a day"
        body="Track 3 small habits. Tap once when you do them. That really is it."
        art={<Flame streak={5} size={90} />}
        points={[
          { emoji: '🧊', text: 'Miss a day? A freeze or repair mode keeps your streak. Rest days never count against you.' },
        ]}
        cta="Pick my first habit"
      >
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="habit/[id]" options={{ ...header, title: '' }} />
          <Stack.Screen name="habit/edit" options={{ ...header, title: 'Habit', presentation: 'modal' }} />
        </Stack>
      </FirstRun>
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ Fredoka_600SemiBold });
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);
  if (!loaded && !error) return null;
  return (
    <KitRoot brand={brand}>
      <Shell />
    </KitRoot>
  );
}
