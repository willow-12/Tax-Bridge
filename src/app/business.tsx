import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { calculateBusinessTax } from '../util/taxCalculations';

export default function Business() {
  const [revenue, setRevenue] = useState('');
  const [expenses, setExpenses] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  function handleCalculate() {
    const r = parseFloat(revenue);
    const e = parseFloat(expenses) || 0;
    if (!r || r <= 0) { setError('Please enter your total income'); return; }
    setError('');
    setResult(calculateBusinessTax(r, e));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Business Tax</Text>
      <Text style={styles.subtitle}>Calculate tax on your business profit</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}> Business tax is calculated on your profit, not your total income. Profit = Income - Expenses</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Total Business Income This Year (ETB)</Text>
        <TextInput style={styles.input} placeholder="e.g. 500000" placeholderTextColor="#AAAAAA" keyboardType="numeric" value={revenue} onChangeText={setRevenue} />
        <Text style={styles.label}>Total Business Expenses This Year (ETB)</Text>
        <TextInput style={styles.input} placeholder="e.g. 200000" placeholderTextColor="#AAAAAA" keyboardType="numeric" value={expenses} onChangeText={setExpenses} />
        <Text style={styles.hint}>Expenses include: rent, staff pay, electricity, materials, equipment</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>
      </View>

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Your Tax Breakdown</Text>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Total Income</Text>
            <Text style={styles.resultValue}>ETB {result.annualRevenue.toLocaleString()}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Total Expenses</Text>
            <Text style={[styles.resultValue, { color: '#CC4444' }]}>- ETB {result.allowableExpenses.toLocaleString()}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Your Profit</Text>
            <Text style={styles.resultValue}>ETB {result.netProfit.toLocaleString()}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Tax Rate</Text>
            <Text style={[styles.resultValue, { color: '#E07B39' }]}>{result.rate}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Tax Amount</Text>
            <Text style={[styles.resultValue, { color: '#CC4444' }]}>- ETB {result.taxAmount.toLocaleString()}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Profit After Tax</Text>
            <Text style={styles.totalValue}>ETB {result.afterTaxProfit.toLocaleString()}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F9F7' },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111111', marginTop: 20 },
  subtitle: { fontSize: 13, color: '#888888', marginTop: 4, marginBottom: 16 },
  infoBox: { backgroundColor: '#E8F5ED', borderRadius: 12, padding: 14, marginBottom: 16 },
  infoText: { fontSize: 13, color: '#1B6B3A', lineHeight: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  label: { fontSize: 13, color: '#333333', marginBottom: 8, fontWeight: '500' },
  input: { backgroundColor: '#F5F5F5', borderRadius: 10, padding: 14, fontSize: 16, color: '#111111', marginBottom: 16, borderWidth: 1, borderColor: '#EEEEEE' },
  hint: { fontSize: 11, color: '#AAAAAA', marginBottom: 16, lineHeight: 18 },
  error: { color: '#CC0000', fontSize: 12, marginBottom: 12 },
  button: { backgroundColor: '#2E86AB', borderRadius: 12, padding: 16, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  resultCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  resultTitle: { fontSize: 16, fontWeight: 'bold', color: '#111111', marginBottom: 16 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  resultLabel: { fontSize: 13, color: '#888888' },
  resultValue: { fontSize: 14, color: '#111111', fontWeight: '600' },
  totalRow: { marginTop: 12, paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 2, borderTopColor: '#2E86AB' },
  totalLabel: { fontSize: 15, fontWeight: 'bold', color: '#2E86AB' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#2E86AB' },
});
