import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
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
import { useSettings } from '../../hooks/useSettings';

export default function SettingsScreen() {
  const { settings, update } = useSettings();

  const [fireNumber, setFireNumber] = useState('');
  const [annualReturn, setAnnualReturn] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');

  useEffect(() => {
    if (settings) {
      setFireNumber(settings.fire_number > 0 ? String(settings.fire_number) : '');
      setAnnualReturn(String((settings.expected_annual_return * 100).toFixed(2)));
      setMonthlyContribution(settings.monthly_contribution > 0 ? String(settings.monthly_contribution) : '');
    }
  }, [settings]);

  const handleSave = () => {
    const fn = parseFloat(fireNumber);
    const ar = parseFloat(annualReturn);
    const mc = parseFloat(monthlyContribution || '0');

    if (isNaN(fn) || fn <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid FIRE number.');
      return;
    }
    if (isNaN(ar) || ar <= 0 || ar > 100) {
      Alert.alert('Invalid Input', 'Expected return must be between 0 and 100.');
      return;
    }

    update({ fire_number: fn, expected_annual_return: ar / 100, monthly_contribution: isNaN(mc) ? 0 : mc });
    Alert.alert('Saved', 'Settings updated.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.header}>Settings</Text>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>FIRE Goal</Text>

            <Text style={styles.label}>FIRE Number ($)</Text>
            <TextInput
              style={styles.input}
              value={fireNumber}
              onChangeText={setFireNumber}
              keyboardType="numeric"
              placeholder="e.g. 1500000"
              placeholderTextColor="#bbb"
            />

            <Text style={styles.label}>Expected Annual Return (%)</Text>
            <TextInput
              style={styles.input}
              value={annualReturn}
              onChangeText={setAnnualReturn}
              keyboardType="numeric"
              placeholder="e.g. 7"
              placeholderTextColor="#bbb"
            />

            <Text style={styles.label}>Monthly Contribution to FIRE Accounts ($)</Text>
            <TextInput
              style={styles.input}
              value={monthlyContribution}
              onChangeText={setMonthlyContribution}
              keyboardType="numeric"
              placeholder="e.g. 2000"
              placeholderTextColor="#bbb"
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save Settings</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push('/contribution/new')}
            >
              <Text style={styles.actionText}>💰  Log a Contribution</Text>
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
  header: { fontSize: 26, fontWeight: '800', color: '#1a1a2e', marginBottom: 16 },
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
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a2e', marginBottom: 16 },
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
  saveBtn: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  actionBtn: {
    backgroundColor: '#f4f6f9',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  actionText: { color: '#1a1a2e', fontWeight: '600', fontSize: 15 },
});
