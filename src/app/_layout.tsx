import { Tabs, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { useTaxStore } from '../store/useTaxStore';

export default function RootLayout() {
  const isWorkspaceInitialized = useTaxStore((state) => state.isWorkspaceInitialized);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Determine if the user is currently looking at the welcome onboarding page
    const inWelcomeScreen = segments[0] === 'welcome';

    //  Security Redirect Gate
    if (!isWorkspaceInitialized && !inWelcomeScreen) {
      // Force un-authenticated traffic straight back to the login gate
      router.replace('/welcome');
    } else if (isWorkspaceInitialized && inWelcomeScreen) {
      // If securely logged in, push them straight past the gate into the app dashboard
      router.replace('/');
    }
  }, [isWorkspaceInitialized, segments]);

  // If they aren't logged in yet, render a clean slot layout that completely hides the bottom tab bars!
  if (!isWorkspaceInitialized) {
    return <Tabs screenOptions={{ tabBarStyle: { display: 'none' } }} />;
  }

  // Once authenticated successfully, display the beautiful, interactive navigation layout menu
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#059669' }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="employment" options={{ title: 'Employment' }} />
      <Tabs.Screen name="business" options={{ title: 'Business' }} />
      <Tabs.Screen name="vat" options={{ title: 'VAT/Catagory B' }} />
      <Tabs.Screen name="corporate" options={{ title: 'Corporate' }} />
    </Tabs>
  );
}
