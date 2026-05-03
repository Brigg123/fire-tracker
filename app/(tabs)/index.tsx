import { router } from 'expo-router';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FireProgressBar from '../../components/FireProgressBar';
import ProjectionChart from '../../components/ProjectionChart';
import { useAccounts } from '../../hooks/useAccounts';
import { useHistory } from '../../hooks/useHistory';
import { useSettings } from '../../hooks/useSettings';
import { formatCurrency, formatMonths, monthsToFire } from '../../utils/fireCalc';

export default function DashboardScreen() {
  const { settings } = useSettings();
  const { totalNetWorth, fireEligibleTotal } = useAccounts();
  const { takeSnapshot } = useHistory();

  if (!settings) return null;

  const months = monthsToFire(
    fireEligibleTotal,
    settings.fire_number,
    settings.monthly_contribution,
    settings.expected_annual_return
  );

  const handleSnapshot = () => {
    Alert.alert('Save Snapshot', 'Record today\'s net worth?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Save',
        onPress: () => {
          takeSnapshot(totalNetWorth, fireEligibleTotal);
          Alert.alert('Saved', 'Net worth snapshot recorded!');
        },
      },
    ]);
  };

  const fireNotSet = settings.fire_number === 0;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>FIRE Tracker</Text>

        {fireNotSet && (
          <TouchableOpacity style={styles.setupBanner} onPress={() => router.push('/(tabs)/settings')}>
            <Text style={styles.setupText}>Set your FIRE number in Settings to get started →</Text>
          </TouchableOpacity>
        )}

        <View style={styles.card}>
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Total Net Worth</Text>
              <Text style={styles.statValue}>{formatCurrency(totalNetWorth)}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statLabel}>FIRE Eligible</Text>
              <Text style={[styles.statValue, { color: '#2ecc71' }]}>
                {formatCurrency(fireEligibleTotal)}
              </Text>
            </View>
          </View>

          <FireProgressBar current={fireEligibleTotal} target={settings.fire_number} />

          <View style={styles.timeRow}>
            <Text style={styles.timeLabel}>Time to FIRE</Text>
            <Text style={styles.timeValue}>{formatMonths(months)}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <ProjectionChart
            currentBalance={fireEligibleTotal}
            monthlyContribution={settings.monthly_contribution}
            annualReturn={settings.expected_annual_return}
            monthsToFire={months}
          />
        </View>

        <TouchableOpacity style={styles.snapshotBtn} onPress={handleSnapshot}>
          <Text style={styles.snapshotText}>📸  Save Net Worth Snapshot</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f9' },
  scroll: { padding: 20, paddingBottom: 40 },
  header: { fontSize: 26, fontWeight: '800', color: '#1a1a2e', marginBottom: 16 },
  setupBanner: {
    backgroundColor: '#fff3cd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f39c12',
  },
  setupText: { color: '#856404', fontSize: 13, fontWeight: '600' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  statRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: { fontSize: 12, color: '#999', marginBottom: 4 },
  statValue: { fontSize: 22, fontWeight: '800', color: '#1a1a2e' },
  statDivider: { width: 1, height: 40, backgroundColor: '#eee' },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  timeLabel: { fontSize: 14, color: '#555' },
  timeValue: { fontSize: 18, fontWeight: '700', color: '#1a1a2e' },
  snapshotBtn: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  snapshotText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
