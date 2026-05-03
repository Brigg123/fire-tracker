import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { initDb } from '../db/database';

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initDb();
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="account/new" options={{ presentation: 'modal' }} />
        <Stack.Screen name="account/[id]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="contribution/new" options={{ presentation: 'modal' }} />
      </Stack>
    </>
  );
}
