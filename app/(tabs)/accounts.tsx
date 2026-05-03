import { router } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccountCard from '../../components/AccountCard';
import { useAccounts } from '../../hooks/useAccounts';
import { formatCurrency } from '../../utils/fireCalc';

export default function AccountsScreen() {
  const { accounts, toggle, totalNetWorth, fireEligibleTotal } = useAccounts();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.header}>Accounts</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/account/new')}>
            <Text style={styles.addText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Net Worth</Text>
            <Text style={styles.summaryValue}>{formatCurrency(totalNetWorth)}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>FIRE Eligible</Text>
            <Text style={[styles.summaryValue, { color: '#2ecc71' }]}>
              {formatCurrency(fireEligibleTotal)}
            </Text>
          </View>
        </View>

        {accounts.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🏦</Text>
            <Text style={styles.emptyText}>No accounts yet.</Text>
            <Text style={styles.emptySubtext}>Tap "+ Add" to add your first account.</Text>
          </View>
        ) : (
          <FlatList
            data={accounts}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <AccountCard account={item} onToggle={toggle} />
            )}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f9' },
  container: { flex: 1, padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  header: { fontSize: 26, fontWeight: '800', color: '#1a1a2e' },
  addBtn: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryLabel: { fontSize: 11, color: '#999', marginBottom: 4 },
  summaryValue: { fontSize: 18, fontWeight: '800', color: '#1a1a2e' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#1a1a2e', marginBottom: 6 },
  emptySubtext: { fontSize: 14, color: '#999' },
});
