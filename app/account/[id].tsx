import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AccountType } from '../../db/queries';
import { useAccounts } from '../../hooks/useAccounts';

const ACCOUNT_TYPES: AccountType[] = ['401k', 'IRA', 'Roth IRA', 'Brokerage', 'Savings', 'HSA', 'Other'];

export default function EditAccountScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { accounts, edit, remove } = useAccounts();

  const account = accounts.find((a) => a.id === Number(id));

  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>('401k');
  const [balance, setBalance] = useState('');
  const [countsTowardFire, setCountsTowardFire] = useState(true);

  useEffect(() => {
    if (account) {
      setName(account.name);
      setType(account.type);
      setBalance(String(account.balance));
      setCountsTowardFire(account.counts_toward_fire === 1);
    }
  }, [account]);

  if (!account) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ padding: 20 }}>Account not found.</Text>
      </SafeAreaView>
    );
  }

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Missing Name', 'Please enter an account name.');
      return;
    }
    const bal = parseFloat(balance || '0');
    if (isNaN(bal)) {
      Alert.alert('Invalid Balance', 'Please enter a valid balance.');
      return;
    }
    edit({ id: account.id, name: name.trim(), type, balance: bal, counts_toward_fire: countsTowardFire ? 1 : 0 });
    router.back();
  };

  const handleDelete = () => {
    Alert.alert('Delete Account', `Remove "${account.name}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          remove(account.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.back}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.header}>Edit Account</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Account Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Account name"
              placeholderTextColor="#bbb"
            />

            <Text style={styles.label}>Account Type</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.typeRow}>
              {ACCOUNT_TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.typeChip, type === t && styles.typeChipActive]}
                  onPress={() => setType(t)}
                >
                  <Text style={[styles.typeChipText, type === t && styles.typeChipTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Current Balance ($)</Text>
            <TextInput
              style={styles.input}
              value={balance}
              onChangeText={setBalance}
              keyboardType="numeric"
              placeholder="e.g. 50000"
              placeholderTextColor="#bbb"
            />

            <View style={styles.switchRow}>
              <View>
                <Text style={styles.switchLabel}>Counts Toward FIRE Number</Text>
                <Text style={styles.switchSub}>Toggle off for non-retirement assets</Text>
              </View>
              <Switch
                value={countsTowardFire}
                onValueChange={setCountsTowardFire}
                trackColor={{ true: '#2ecc71', false: '#ccc' }}
                thumbColor="#fff"
              />
            </View>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
              <Text style={styles.deleteBtnText}>Delete Account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f9' },
  scroll: { padding: 20, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 16 },
  back: { color: '#3498db', fontSize: 16 },
  header: { fontSize: 22, fontWeight: '800', color: '#1a1a2e' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  label: { fontSize: 13, color: '#555', marginBottom: 6, fontWeight: '500' },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#1a1a2e',
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  typeRow: { flexDirection: 'row', marginBottom: 16 },
  typeChip: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#fafafa',
  },
  typeChipActive: { backgroundColor: '#1a1a2e', borderColor: '#1a1a2e' },
  typeChipText: { color: '#555', fontSize: 13, fontWeight: '600' },
  typeChipTextActive: { color: '#fff' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  switchLabel: { fontSize: 14, fontWeight: '600', color: '#1a1a2e' },
  switchSub: { fontSize: 12, color: '#999', marginTop: 2 },
  saveBtn: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  deleteBtn: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e74c3c',
  },
  deleteBtnText: { color: '#e74c3c', fontWeight: '700', fontSize: 15 },
});
