import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Account } from '../db/queries';
import { formatCurrency } from '../utils/fireCalc';

interface Props {
  account: Account;
  onToggle: (id: number, current: 0 | 1) => void;
}

const TYPE_COLORS: Record<string, string> = {
  '401k': '#3498db',
  IRA: '#9b59b6',
  'Roth IRA': '#8e44ad',
  Brokerage: '#e67e22',
  Savings: '#27ae60',
  HSA: '#16a085',
  Other: '#7f8c8d',
};

export default function AccountCard({ account, onToggle }: Props) {
  const color = TYPE_COLORS[account.type] ?? '#7f8c8d';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/account/${account.id}`)}
      activeOpacity={0.75}
    >
      <View style={[styles.typeBadge, { backgroundColor: color }]}>
        <Text style={styles.typeText}>{account.type}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{account.name}</Text>
        <Text style={styles.balance}>{formatCurrency(account.balance)}</Text>
      </View>
      <View style={styles.fireRow}>
        <Text style={styles.fireLabel}>FIRE</Text>
        <Switch
          value={account.counts_toward_fire === 1}
          onValueChange={() => onToggle(account.id, account.counts_toward_fire)}
          trackColor={{ true: '#2ecc71', false: '#ccc' }}
          thumbColor="#fff"
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  typeBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 12,
  },
  typeText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '600', color: '#1a1a2e' },
  balance: { fontSize: 13, color: '#555', marginTop: 2 },
  fireRow: { alignItems: 'center' },
  fireLabel: { fontSize: 10, color: '#999', marginBottom: 2 },
});
