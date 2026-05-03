import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NetWorthSnapshot } from '../db/queries';
import { formatCurrency } from '../utils/fireCalc';

interface Props {
  snapshot: NetWorthSnapshot;
  onDelete: (id: number) => void;
}

export default function SnapshotCard({ snapshot, onDelete }: Props) {
  const handleDelete = () => {
    Alert.alert('Delete Snapshot', 'Remove this net worth snapshot?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(snapshot.id) },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.main}>
        <Text style={styles.date}>{snapshot.date}</Text>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Net Worth</Text>
            <Text style={styles.value}>{formatCurrency(snapshot.total_net_worth)}</Text>
          </View>
          <View style={styles.divider} />
          <View>
            <Text style={styles.label}>FIRE Eligible</Text>
            <Text style={[styles.value, { color: '#2ecc71' }]}>
              {formatCurrency(snapshot.fire_eligible_total)}
            </Text>
          </View>
        </View>
        {snapshot.notes ? <Text style={styles.notes}>{snapshot.notes}</Text> : null}
      </View>
      <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    alignItems: 'center',
  },
  main: { flex: 1 },
  date: { fontSize: 12, color: '#999', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center' },
  divider: { width: 1, height: 30, backgroundColor: '#eee', marginHorizontal: 16 },
  label: { fontSize: 11, color: '#999', marginBottom: 2 },
  value: { fontSize: 16, fontWeight: '700', color: '#1a1a2e' },
  notes: { fontSize: 12, color: '#888', marginTop: 6, fontStyle: 'italic' },
  deleteBtn: { padding: 6 },
  deleteText: { color: '#ccc', fontSize: 16 },
});
