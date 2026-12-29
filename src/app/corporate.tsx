import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { calculateCorporateTax, calculateWithholdingTax } from '../util/taxCalculations';

export default function Corporate() {
  const [netProfit, setNetProfit] = useState('');
  const [dividend, setDividend] = useState('');
  const [purchase, setPurchase] = useState('');
  const [result, setResult] = useState<any>(null);
  const [whtResult, setWhtResult] = useState<any>(null);

  function handleCalculate() {
    const p = parseFloat(netProfit);
    const d = parseFloat(dividend) || 0;
    if (!p || p <= 0) return;
    setResult(calculateCorporateTax(p, d));
  }

  function handleWHT() {
    const a = parseFloat(purchase);
    if (!a || a <= 0) return;
    setWhtResult(calculateWithholdingTax(a));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Corporate Tax</Text>
      <Text style={styles.subtitle}>For registered companies and PLCs — 30% flat rate</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Company Profit This Year (ETB)</Text>
        <TextInput style={styles.input} placeholder="e.g. 2000000" placeholderTextColor="#AAAAAA" keyboardType="numeric" value={netProfit} onChangeText={setNetProfit} />
        <Text style={styles.label}>Dividends to Be Paid Out (ETB) — Optional</Text>
        <TextInput style={styles.input} placeholder="e.g. 500000" placeholderTextColor="#AAAAAA" keyboardType="numeric" value={dividend} onChangeText={setDividend} />
        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>
      </View>

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Tax Breakdown</Text>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Company Profit</Text>
            <Text style={styles.resultValue}>ETB {result.netProfit.toLocaleString()}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Corporate Tax (30%)</Text>
            <Text style={[styles.resultValue, { color: '#CC4444' }]}>- ETB {result.corporateTax.toLocaleString()}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Profit After Tax</Text>
            <Text style={styles.resultValue}>ETB {result.afterTaxProfit.toLocaleString()}</Text>
          </View>
          {result.dividendDeclared > 0 && (
            <>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Dividends</Text>
                <Text style={styles.resultValue}>ETB {result.dividendDeclared.toLocaleString()}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Tax on Dividends (10%)</Text>
                <Text style={[styles.resultValue, { color: '#CC4444' }]}>- ETB {result.dividendWHT.toLocaleString()}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Dividends After Tax</Text>
                <Text style={styles.resultValue}>ETB {result.netDividend.toLocaleString()}</Text>
              </View>
            </>
          )}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Tax to Pay</Text>
            <Text style={styles.totalValue}>ETB {result.totalTax.toLocaleString()}</Text>
          </View>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Purchase Tax (Withholding)</Text>
        <Text style={styles.cardSub}>When you buy goods worth more than 10,000 ETB, 2% is held back</Text>
        <Text style={styles.label}>Purchase Amount (ETB)</Text>
        <TextInput style={styles.input} placeholder="e.g. 50000" placeholderTextColor="#AAAAAA" keyboardType="numeric" value={purchase} onChangeText={setPurchase} />
        <TouchableOpacity style={[styles.button, { backgroundColor: '#7B2D8B' }]} onPress={handleWHT}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>
        {whtResult && (
          <View style={styles.resultBox}>
            {!whtResult.applies ? (
              <Text style={styles.noWHT}>✓ No purchase tax — amount is 10,000 ETB or less</Text>
            ) : (
              <>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Purchase Amount</Text>
                  <Text style={styles.resultValue}>ETB {whtResult.purchaseAmount.toLocaleString()}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Tax Held Back (2%)</Text>
                  <Text style={[styles.resultValue, { color: '#CC4444' }]}>- ETB {whtResult.whtAmount.toLocaleString()}</Text>
                </View>
                <View style={[styles.resultRow, { borderBottomWidth: 0 }]}>
                  <Text style={[styles.resultLabel, { color: '#7B2D8B', fontWeight: 'bold' }]}>Amount You Pay</Text>
                  <Text style={[styles.resultValue, { color: '#7B2D8B', fontSize: 16 }]}>ETB {whtResult.netPayable.toLocaleString()}</Text>
                </View>
              </>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F9F7' },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111111', marginTop: 20 },
  subtitle: { fontSize: 13, color: '#888888', marginTop: 4, marginBottom: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#111111', marginBottom: 4 },
  cardSub: { fontSize: 12, color: '#888888', marginBottom: 16, lineHeight: 18 },
  label: { fontSize: 13, color: '#333333', marginBottom: 8, fontWeight: '500' },
  input: { backgroundColor: '#F5F5F5', borderRadius: 10, padding: 14, fontSize: 16, color: '#111111', marginBottom: 16, borderWidth: 1, borderColor: '#EEEEEE' },
  button: { backgroundColor: '#7B2D8B', borderRadius: 12, padding: 16, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  resultCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  resultTitle: { fontSize: 16, fontWeight: 'bold', color: '#111111', marginBottom: 16 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  resultLabel: { fontSize: 13, color: '#888888' },
  resultValue: { fontSize: 14, color: '#111111', fontWeight: '600' },
  totalRow: { marginTop: 12, paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 2, borderTopColor: '#7B2D8B' },
  totalLabel: { fontSize: 15, fontWeight: 'bold', color: '#7B2D8B' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#7B2D8B' },
  resultBox: { marginTop: 16, backgroundColor: '#F7F9F7', borderRadius: 10, padding: 12 },
  noWHT: { fontSize: 13, color: '#1B6B3A', textAlign: 'center', padding: 8 },
});
