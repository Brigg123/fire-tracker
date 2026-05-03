import React, { useMemo } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { formatCurrency, projectionData } from '../utils/fireCalc';

interface Props {
  currentBalance: number;
  monthlyContribution: number;
  annualReturn: number;
  monthsToFire: number;
}

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function ProjectionChart({
  currentBalance,
  monthlyContribution,
  annualReturn,
  monthsToFire,
}: Props) {
  const displayMonths = isFinite(monthsToFire) ? Math.min(monthsToFire + 24, 600) : 360;

  const data = useMemo(
    () => projectionData(currentBalance, monthlyContribution, annualReturn, displayMonths),
    [currentBalance, monthlyContribution, annualReturn, displayMonths]
  );

  const chartData = data.map((p) => ({ value: Math.round(p.balance) }));

  if (chartData.length < 2) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Add accounts and set a FIRE number to see projection.</Text>
      </View>
    );
  }

  return (
    <View>
      <Text style={styles.title}>Projected Growth</Text>
      <LineChart
        data={chartData}
        width={SCREEN_WIDTH - 48}
        height={180}
        color="#2ecc71"
        thickness={2}
        hideDataPoints
        areaChart
        startFillColor="#2ecc71"
        endFillColor="#fff"
        startOpacity={0.3}
        endOpacity={0.05}
        yAxisLabelWidth={60}
        formatYLabel={(v) => formatCurrency(Number(v))}
        noOfSections={4}
        rulesColor="#f0f0f0"
        xAxisColor="#ccc"
        yAxisColor="#ccc"
      />
      {isFinite(monthsToFire) && (
        <Text style={styles.fireLabel}>
          FIRE target reached at ~{Math.round(monthsToFire / 12)} years
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 14, fontWeight: '600', color: '#1a1a2e', marginBottom: 8 },
  fireLabel: { fontSize: 12, color: '#e74c3c', textAlign: 'center', marginTop: 4 },
  empty: { padding: 16, alignItems: 'center' },
  emptyText: { color: '#999', textAlign: 'center', fontSize: 13 },
});
