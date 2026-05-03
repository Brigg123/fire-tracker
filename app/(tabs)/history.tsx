import React, { useMemo } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { SafeAreaView } from 'react-native-safe-area-context';
import SnapshotCard from '../../components/SnapshotCard';
import { useHistory } from '../../hooks/useHistory';
import { formatCurrency } from '../../utils/fireCalc';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HistoryScreen() {
  const { snapshots, remove } = useHistory();

  const chartData = useMemo(() => {
    const sorted = [...snapshots].sort((a, b) => a.date.localeCompare(b.date));
    return sorted.map((s) => ({ value: Math.round(s.fire_eligible_total) }));
  }, [snapshots]);

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={snapshots}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.scroll}
        ListHeaderComponent={
          <>
            <Text style={styles.header}>Net Worth History</Text>

            {chartData.length >= 2 ? (
              <View style={styles.chartCard}>
                <Text style={styles.chartTitle}>FIRE Eligible Balance Over Time</Text>
                <LineChart
                  data={chartData}
                  width={SCREEN_WIDTH - 72}
                  height={160}
                  color="#2ecc71"
                  thickness={2}
                  hideDataPoints={chartData.length > 20}
                  areaChart
                  startFillColor="#2ecc71"
                  endFillColor="#fff"
                  startOpacity={0.3}
                  endOpacity={0.05}
                  yAxisLabelWidth={60}
                  formatYLabel={(v) => formatCurrency(Number(v))}
                  noOfSections={3}
                  rulesColor="#f0f0f0"
                  xAxisColor="#ccc"
                  yAxisColor="#ccc"
                />
              </View>
            ) : (
              <View style={styles.emptyChart}>
                <Text style={styles.emptyChartText}>
                  Take at least 2 snapshots from the Dashboard to see a chart.
                </Text>
              </View>
            )}

            <Text style={styles.sectionTitle}>Snapshots</Text>
          </>
        }
        renderItem={({ item }) => <SnapshotCard snapshot={item} onDelete={remove} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text style={styles.emptyText}>No snapshots yet.</Text>
            <Text style={styles.emptySub}>Go to the Dashboard and tap "Save Net Worth Snapshot".</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f9' },
  scroll: { padding: 20, paddingBottom: 40 },
  header: { fontSize: 26, fontWeight: '800', color: '#1a1a2e', marginBottom: 16 },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  chartTitle: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 10 },
  emptyChart: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  emptyChartText: { color: '#999', textAlign: 'center', fontSize: 13 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a2e', marginBottom: 10 },
  empty: { alignItems: 'center', paddingTop: 40 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#1a1a2e', marginBottom: 6 },
  emptySub: { fontSize: 13, color: '#999', textAlign: 'center' },
});
