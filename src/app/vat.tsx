import Big from 'big.js';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function VatCalculator() {
  const [incomeInput, setIncomeInput] = useState('');
  const [specialServices, setSpecialServices] = useState(false);
  const [result, setResult] = useState<{ title: string; desc: string; tax: string } | null>(null);

  function handleCheckStatus() {
    if (!incomeInput) return;
    
    // Use Big.js to handle precision math strings safely
    const income = new Big(incomeInput);
    const vatThreshold = new Big(2000000); // 👈 FIXED: Updated threshold to 2 Million ETB

    if (income.lt(vatThreshold)) {
      // Calculate 2% Presumptive Tax rate for standard retail Category B businesses
      const taxAmount = income.times(0.02).toFixed(2);
      
      setResult({
        title: "Category B Presumptive Tax", // 👈 FIXED: Scrubbed out "You pay TOT"
        desc: "Your annual turnover falls below the 2,000,000 ETB threshold. Under Proclamation No. 1395/2025, legacy flat TOT is abolished and replaced by Category B Presumptive rates.",
        tax: `Estimated Yearly Tax (2%): ETB ${parseFloat(taxAmount).toLocaleString()}`
      });
    } else {
      setResult({
        title: "Standard VAT Registered Status",
        desc: "Your yearly business income exceeds the mandatory 2,000,000 ETB registration ceiling under Proclamation No. 1341/2024.",
        tax: "Required to file 15% standard VAT returns monthly."
      });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.screenTitle}>VAT / Category B Engine</Text>
      <Text style={styles.subtext}>Check which fiscal framework applies to your business turnover.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionHeader}>Do I pay VAT or Category B Tax?</Text>
        <Text style={styles.caption}>Businesses that earn over 2,000,000 ETB per year pay VAT. Others fall under Category B.</Text>
        
        <Text style={styles.label}>Your Yearly Business Income (ETB)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 800000"
          keyboardType="numeric"
          value={incomeInput}
          onChangeText={setIncomeInput}
        />

        <View style={styles.row}>
          <Text style={styles.rowText}>Do you offer special services?</Text>
          <Switch value={specialServices} onValueChange={setSpecialServices} />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCheckStatus}>
          <Text style={styles.buttonText}>Check My Status</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>{result.title}</Text>
            <Text style={styles.resultDesc}>{result.desc}</Text>
            <Text style={styles.resultTax}>{result.tax}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#F8FAFC' },
  screenTitle: { fontSize: 24, fontWeight: 'bold', color: '#0F172A', marginBottom: 4 },
  subtext: { fontSize: 13, color: '#64748B', marginBottom: 20 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.05, elevation: 2 },
  sectionHeader: { fontSize: 16, fontWeight: 'bold', color: '#1E293B', marginBottom: 4 },
  caption: { fontSize: 12, color: '#64748B', marginBottom: 16, lineHeight: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 8 },
  input: { height: 48, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, paddingHorizontal: 12, backgroundColor: '#F8FAFC', marginBottom: 16, fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  rowText: { fontSize: 14, color: '#334155' },
  button: { height: 48, backgroundColor: '#D97706', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  resultBox: { marginTop: 20, padding: 16, backgroundColor: '#FEF3C7', borderRadius: 8, borderWidth: 1, borderColor: '#F59E0B' },
  resultTitle: { fontSize: 16, fontWeight: 'bold', color: '#92400E', marginBottom: 4 },
  resultDesc: { fontSize: 12, color: '#B45309', lineHeight: 18, marginBottom: 8 },
  resultTax: { fontSize: 15, fontWeight: 'bold', color: '#78350F' }
});
