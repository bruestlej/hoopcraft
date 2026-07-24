import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDiagramSettings } from '../src/providers/DiagramSettingsProvider';
import type { PathDisplayMode } from '../src/lib/diagramSettings';
import { colors, spacing } from '../src/theme';

const OPTIONS: Array<{ key: PathDisplayMode; label: string; description: string }> = [
  {
    key: 'full',
    label: 'Full board',
    description: 'Leave every movement on the court — like a coach’s whiteboard.',
  },
  {
    key: 'current',
    label: 'Current action',
    description: 'Show only the active path. Previous strokes clear when the next action starts.',
  },
];

export default function SettingsScreen() {
  const { settings, setPathDisplay, ready } = useDiagramSettings();

  return (
    <View style={styles.screen}>
      <Text style={styles.kicker}>DIAGRAM</Text>
      <Text style={styles.title}>Path display</Text>
      <Text style={styles.sub}>
        Choose how movement paths stay on the court while a play animates.
      </Text>

      {!ready ? (
        <Text style={styles.muted}>Loading…</Text>
      ) : (
        <View style={styles.options}>
          {OPTIONS.map((opt) => {
            const active = settings.pathDisplay === opt.key;
            return (
              <Pressable
                key={opt.key}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => setPathDisplay(opt.key)}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardLabel, active && styles.cardLabelActive]}>{opt.label}</Text>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>
                <Text style={styles.cardBody}>{opt.description}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  kicker: {
    fontFamily: 'DMSans_500Medium',
    color: colors.hardwoodSoft,
    fontSize: 12,
    letterSpacing: 1,
  },
  title: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 40,
    color: colors.chalk,
    letterSpacing: 1,
    marginTop: 4,
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    color: colors.chalkMuted,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  muted: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted },
  options: { gap: 12 },
  card: {
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: spacing.md,
  },
  cardActive: { borderColor: colors.hardwood, backgroundColor: colors.bgElevated },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardLabel: { fontFamily: 'DMSans_700Bold', color: colors.chalk, fontSize: 16 },
  cardLabelActive: { color: colors.hardwoodSoft },
  cardBody: { fontFamily: 'DMSans_400Regular', color: colors.chalkMuted, lineHeight: 20 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: colors.hardwoodSoft },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.hardwoodSoft,
  },
});
