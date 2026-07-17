import React from 'react';
import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';
import { colors } from '../../src/theme';

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  return (
    <View style={{ alignItems: 'center', minWidth: 64 }}>
      <Text
        style={{
          color: focused ? colors.hardwoodSoft : colors.chalkMuted,
          fontFamily: 'DMSans_700Bold',
          fontSize: 11,
          letterSpacing: 0.4,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.chalk,
        headerTitleStyle: { fontFamily: 'BebasNeue_400Regular', fontSize: 28, letterSpacing: 1 },
        tabBarStyle: {
          backgroundColor: colors.bgElevated,
          borderTopColor: colors.border,
          height: 64,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: colors.hardwoodSoft,
        tabBarInactiveTintColor: colors.chalkMuted,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOOPCRAFT',
          tabBarIcon: ({ focused }) => <TabIcon label="HOME" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'LIBRARY',
          tabBarIcon: ({ focused }) => <TabIcon label="PLAYS" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="quiz"
        options={{
          title: 'CALL IT',
          tabBarIcon: ({ focused }) => <TabIcon label="QUIZ" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'PROGRESS',
          tabBarIcon: ({ focused }) => <TabIcon label="STATS" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
