import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAccounts } from '../../hooks/useAccounts';
import { useContributions } from '../../hooks/useContributions';

export default function NewContributionScreen() {
  const { accounts } = useAccounts();
  const { add } = useContributions();

  const [amount, setAmount] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState<number | null>(null);
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a positive contribution amount.');
      return;
    }
    const date = new Date().toISOString().split('T')[0];
    add({ account_id: selectedAccountId, amount: amt, date, notes: notes.trim() || null });
    Alert.alert('Logged', 'Contribution recorded!', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.back}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.header}>Log Contribution</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Amount ($)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="e.g. 500"
              placeholderTextColor="#bbb"
              autoFocus
            />

            <Text style={styles.label}>Account (optional)</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.accountRow}>
              <TouchableOpacity
                style={[styles.accountChip, selectedAccountId === null && styles.accountChipActive]}
                onPress={() => setSelectedAccountId(null)}
              >
                <Text style={[styles.accountChipText, selectedAccountId === null && styles.accountChipTextActive]}>
                  General
                </Text>
              </TouchableOpacity>
              {accounts.map((a) => (
                <TouchableOpacity
                  key={a.id}
                  style={[styles.accountChip, selectedAccountId === a.id && styles.accountChipActive]}
                  onPress={() => setSelectedAccountId(a.id)}
                >
                  <Text style={[styles.accountChipText, selectedAccountId === a.id && styles.accountChipTextActive]}>
                    {a.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Notes (optional)</Text>
            <TextInput
              style={[styles.input, styles.notesInput]}
              value={notes}
              onChangeText={setNotes}
              placeholder="e.g. March paycheck contribution"
              placeholderTextColor="#bbb"
              multiline
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Log Contribution</Text>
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
  notesInput: { height: 80, textAlignVertical: 'top' },
  accountRow: { flexDirection: 'row', marginBottom: 16 },
  accountChip: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#fafafa',
  },
  accountChipActive: { backgroundColor: '#1a1a2e', borderColor: '#1a1a2e' },
  accountChipText: { color: '#555', fontSize: 13, fontWeight: '600' },
  accountChipTextActive: { color: '#fff' },
  saveBtn: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
