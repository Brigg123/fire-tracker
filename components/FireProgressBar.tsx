import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatCurrency } from '../utils/fireCalc';

interface Props {
  current: number;
  target: number;
}

export default function FireProgressBar({ current, target }: Props) {
  const pct = target > 0 ? Math.min(current / target, 1) : 0;
  const displayPct = (pct * 100).toFixed(1);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>FIRE Progress</Text>
        <Text style={styles.pct}>{displayPct}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct * 100}%` }]} />
      </View>
      <View style={styles.labelRow}>
        <Text style={styles.sub}>{formatCurrency(current)}</Text>
        <Text style={styles.sub}>Goal: {formatCurrency(target)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  label: { fontSize: 14, fontWeight: '600', color: '#1a1a2e' },
  pct: { fontSize: 14, fontWeight: '700', color: '#2ecc71' },
  track: {
    height: 14,
    backgroundColor: '#e0e0e0',
    borderRadius: 7,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#2ecc71',
    borderRadius: 7,
  },
  sub: { fontSize: 12, color: '#666' },
});
