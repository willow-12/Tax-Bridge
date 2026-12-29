import Big from 'big.js';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Clean, Certified 6-Tier Brackets per Proclamation No. 1395/2025
const TAX_BRACKETS = [
  { min: 0,     max: 2000,     rate: 0.00, deduction: 0 },
  { min: 2001,  max: 4000,     rate: 0.15, deduction: 300 },
  { min: 4001,  max: 7000,     rate: 0.20, deduction: 500 },
  { min: 7001,  max: 10000,    rate: 0.25, deduction: 850 },
  { min: 10001, max: 14000,    rate: 0.30, deduction: 1350 },
  { min: 14001, max: Infinity, rate: 0.35, deduction: 2050 }
];

export default function EmploymentTaxScreen() {
  // 1. Setup Form Memory States
  const [basicSalary, setBasicSalary] = useState('');
  const [allowances, setAllowances] = useState('');
  const [results, setResults] = useState<any>(null);

  // 2. High-Precision Mathematical Calculation Engine Execution
  const handleCalculate = () => {
    const basic = new Big(parseFloat(basicSalary) || 0);
    const allowance = new Big(parseFloat(allowances) || 0);

    // Gross Salary = Basic + Allowances
    const gross = basic.plus(allowance);

    // Statutory Pension (7% of Basic Salary base)
    const employeePension = basic.times(0.07);
    const employerPension = basic.times(0.11);

    // Taxable Income Layer = Gross - Employee Pension
    const taxableIncome = gross.minus(employeePension);
    const taxableNum = taxableIncome.toNumber();

    // Route calculation payload to matching progressive tier matrix
    const activeBracket = TAX_BRACKETS.find(
      (b) => taxableNum >= b.min && taxableNum <= b.max
    ) || TAX_BRACKETS[TAX_BRACKETS.length - 1];

    // Income Tax = (Taxable Income * Rate) - Deduction Constant
    let incomeTax = taxableIncome.times(activeBracket.rate).minus(activeBracket.deduction);
    if (incomeTax.lt(0)) incomeTax = new Big(0);

    // Net Take-Home Cash = Gross - Pension - Tax
    const netPay = gross.minus(employeePension).minus(incomeTax);
    
    // Total Enterprise Resource Expense Allocation
    const corporateCost = gross.plus(employerPension);

    // Output formatted string structures back to the screen memory
    setResults({
      gross: gross.toFixed(2),
      pension7: employeePension.toFixed(2),
      pension11: employerPension.toFixed(2),
      taxable: taxableIncome.toFixed(2),
      tax: incomeTax.toFixed(2),
      net: netPay.toFixed(2),
      totalCost: corporateCost.toFixed(2)
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>TaxBridge / ታክስብሪጅ</Text>
      <Text style={styles.subtitle}>Schedule A Employment Tax Engine</Text>

      {/* Input Fields Container Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Basic Salary / መሰረታዊ ደመወዝ (ETB)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 40000"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={basicSalary}
          onChangeText={setBasicSalary}
        />

        <Text style={styles.label}>Allowances / ጥቅማጥቅም (ETB)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 15000"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={allowances}
          onChangeText={setAllowances}
        />

        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Compute Payroll Breakdown</Text>
        </TouchableOpacity>
      </View>

      {/* Dynamic Results Ledger Cards Display */}
      {results && (
        <View style={[styles.card, styles.resultsCard]}>
          <Text style={styles.resultsTitle}>Calculation Ledger</Text>
          
          <View style={styles.row}><Text style={styles.rowLabel}>Gross Salary:</Text><Text style={styles.rowValue}>{Number(results.gross).toLocaleString()} ETB</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>Employee Pension (7%):</Text><Text style={[styles.rowValue, styles.negative]}>-{Number(results.pension7).toLocaleString()} ETB</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>Income Tax (PAYE):</Text><Text style={[styles.rowValue, styles.negative]}>-{Number(results.tax).toLocaleString()} ETB</Text></View>
          
          <View style={[styles.row, styles.netRow]}>
            <Text style={styles.netLabel}>Net Take-Home Pay:</Text>
            <Text style={styles.netValue}>{Number(results.net).toLocaleString()} ETB</Text>
          </View>

          <Text style={styles.employerCostNote}>Total Corporate Budget Allocation (With 11% Employer Pension): {Number(results.totalCost).toLocaleString()} ETB</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAFC', padding: 20, alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#64748B', marginBottom: 24, textAlign: 'center' },
  card: { width: '100%', maxWidth: 360, backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, shadowColor: '#0F172A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 3 },
  label: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 6 },
  input: { width: '100%', height: 48, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, paddingHorizontal: 12, marginBottom: 16, backgroundColor: '#F8FAFC', color: '#0F172A', fontSize: 15 },
  button: { width: '100%', height: 52, backgroundColor: '#059669', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  resultsCard: { marginTop: 24, borderColor: '#E2E8F0', borderWidth: 1 },
  resultsTitle: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  rowLabel: { fontSize: 14, color: '#475569' },
  rowValue: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
  negative: { color: '#DC2626' },
  netRow: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  netLabel: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  netValue: { fontSize: 18, fontWeight: 'bold', color: '#059669' },
  employerCostNote: { fontSize: 12, color: '#64748B', fontStyle: 'italic', marginTop: 12, textAlign: 'center', backgroundColor: '#F8FAFC', padding: 8, borderRadius: 6 }
});
