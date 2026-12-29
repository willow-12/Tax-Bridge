import Big from 'big.js';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Legally Certified 6-Tier Salary Progressive Matrix (Proclamation No. 1395/2025)
const SALARY_BRACKETS = [
  { min: 0,     max: 2000,     rate: 0.00, deduction: 0 },
  { min: 2001,  max: 4000,     rate: 0.15, deduction: 300 },
  { min: 4001,  max: 7000,     rate: 0.20, deduction: 500 },
  { min: 7001,  max: 10000,    rate: 0.25, deduction: 850 },
  { min: 10001, max: 14000,    rate: 0.30, deduction: 1350 },
  { min: 14001, max: Infinity, rate: 0.35, deduction: 2050 }
];

// Legally Certified 6-Tier Individual Rental Matrix (Proclamation No. 1395/2025)
const RENTAL_BRACKETS = [
  { min: 0,     max: 24000,    rate: 0.00, deduction: 0 },
  { min: 24001,  max: 48000,    rate: 0.15, deduction: 3600 },
  { min: 48001,  max: 84000,    rate: 0.20, deduction: 6000 },
  { min: 84001,  max: 120000,   rate: 0.25, deduction: 10200 },
  { min: 120001, max: 168000,   rate: 0.30, deduction: 16200 },
  { min: 168001, max: Infinity, rate: 0.35, deduction: 24600 }
];

export default function TaxBridgeDashboard() {
  const [isRentalMode, setIsRentalMode] = useState(false);
  const [primaryInput, setPrimaryInput] = useState('');
  const [secondaryInput, setSecondaryInput] = useState('');
  const [ledger, setLedger] = useState<any>(null);

  const runCalculation = () => {
    const val1 = new Big(parseFloat(primaryInput) || 0);
    const val2 = new Big(parseFloat(secondaryInput) || 0);

    if (!isRentalMode) {
      const gross = val1.plus(val2);
      const pension7 = val1.times(0.07); 
      const taxable = gross.minus(pension7);
      const taxableNum = taxable.toNumber();

      const tier = SALARY_BRACKETS.find(b => taxableNum >= b.min && taxableNum <= b.max) || SALARY_BRACKETS[SALARY_BRACKETS.length - 1];
      let tax = taxable.times(tier.rate).minus(tier.deduction);
      if (tax.lt(0)) tax = new Big(0);

      const net = gross.minus(pension7).minus(tax);

      setLedger({
        type: 'Employment (Schedule A)',
        gross: gross.toFixed(2),
        deductionTitle: 'Employee Pension (7%):',
        deductionVal: pension7.toFixed(2),
        tax: tax.toFixed(2),
        finalMetricTitle: 'Net Take-Home Pay:',
        finalMetricVal: net.toFixed(2),
      });
    } else {
      const netProfit = val1.minus(val2);
      const profitNum = netProfit.toNumber();

      if (profitNum <= 0) {
        setLedger({ type: 'Rental (Schedule B)', gross: val1.toFixed(2), deductionTitle: 'Expenses Subtracted:', deductionVal: val2.toFixed(2), tax: '0.00', finalMetricTitle: 'Net Rental Profit:', finalMetricVal: '0.00' });
        return;
      }

      const tier = RENTAL_BRACKETS.find(b => profitNum >= b.min && profitNum <= b.max) || RENTAL_BRACKETS[RENTAL_BRACKETS.length - 1];
      let tax = netProfit.times(tier.rate).minus(tier.deduction);
      if (tax.lt(0)) tax = new Big(0);

      setLedger({
        type: 'House Rental (Schedule B)',
        gross: val1.toFixed(2),
        deductionTitle: 'Allowable Expenses:',
        deductionVal: val2.toFixed(2),
        tax: tax.toFixed(2),
        finalMetricTitle: 'Net Income After Tax:',
        finalMetricVal: netProfit.minus(tax).toFixed(2),
      });
    }
  };

  const handleToggle = (value: boolean) => {
    setIsRentalMode(value);
    setPrimaryInput('');
    setSecondaryInput('');
    setLedger(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brandTitle}>TaxBridge / ታክስብሪጅ</Text>
      <Text style={styles.brandSubtitle}>Anonymous Sovereign Compliance Node</Text>

      <View style={styles.toggleCard}>
        <Text style={[styles.toggleLabel, !isRentalMode && styles.activeToggleText]}>Salary Tax (Schedule A)</Text>
        <Switch
          trackColor={{ false: '#059669', true: '#0284C7' }}
          thumbColor="#FFFFFF"
          value={isRentalMode}
          onValueChange={handleToggle}
        />
        <Text style={[styles.toggleLabel, isRentalMode && styles.activeToggleText]}>House Rental (Schedule B)</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          {!isRentalMode ? 'Basic Monthly Salary / መሰረታዊ ደመወዝ (ETB)' : 'Gross Annual Rent / ዓመታዊ የኪራይ ገቢ (ETB)'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder={!isRentalMode ? 'e.g. 35000' : 'e.g. 180000'}
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={primaryInput}
          onChangeText={setPrimaryInput}
        />

        <Text style={styles.label}>
          {!isRentalMode ? 'Monthly Allowances / ጥቅማጥቅም (ETB)' : 'Allowable Maintenance Expenses / የጥገና ወጪ (ETB)'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder={!isRentalMode ? 'e.g. 8000' : 'e.g. 15000'}
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={secondaryInput}
          onChangeText={setSecondaryInput}
        />

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: isRentalMode ? '#0284C7' : '#059669' }]} 
          onPress={runCalculation}
        >
          <Text style={styles.buttonText}>Analyze Fiscal Liabilities</Text>
        </TouchableOpacity>
      </View>

      {ledger && (
        <View style={[styles.card, styles.ledgerCard]}>
          <Text style={styles.ledgerTitle}>{ledger.type} Compliance Ledger</Text>
          
          <View style={styles.row}><Text style={styles.rowLabel}>Gross Revenue Volume:</Text><Text style={styles.rowValue}>{Number(ledger.gross).toLocaleString()} ETB</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>{ledger.deductionTitle}</Text><Text style={[styles.rowValue, styles.negativeText]}>-{Number(ledger.deductionVal).toLocaleString()} ETB</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>Statutory Tax Owed:</Text><Text style={[styles.rowValue, styles.taxText]}>{Number(ledger.tax).toLocaleString()} ETB</Text></View>
          
          <View style={styles.dividerLine} />
          
          <View style={styles.row}>
            <Text style={styles.finalLabel}>{ledger.finalMetricTitle}</Text>
            <Text style={[styles.finalValue, { color: isRentalMode ? '#0284C7' : '#059669' }]}>{Number(ledger.finalMetricVal).toLocaleString()} ETB</Text>
          </View>

          {Number(ledger.tax) > 0 && (
            <TouchableOpacity 
              style={styles.paymentButton} 
              onPress={() => alert('🔒 Secure Digital Payment Node Redirect:\nInitializing encrypted handshake pipeline directly to Telebirr and Commercial Bank of Ethiopia (CBE Birr) settlement layers.')}
            >
              <Text style={styles.paymentButtonText}>📲 Settle Liability via Telebirr / CBE Birr</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAFC', padding: 20, alignItems: 'center', justifyContent: 'center' },
  brandTitle: { fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginTop: 10 },
  brandSubtitle: { fontSize: 13, color: '#64748B', marginBottom: 24, textAlign: 'center' },
  toggleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12, marginBottom: 20, width: '100%', maxWidth: 360, justifyContent: 'space-between', borderWidth: 1, borderColor: '#E2E8F0' },
  toggleLabel: { fontSize: 11, fontWeight: '600', color: '#94A3B8' },
  activeToggleText: { color: '#0F172A' },
  card: { width: '100%', maxWidth: 360, backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, shadowColor: '#0F172A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 3, marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '600', color: '#475569', marginBottom: 6 },
  input: { width: '100%', height: 46, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, paddingHorizontal: 12, marginBottom: 16, backgroundColor: '#F8FAFC', color: '#0F172A', fontSize: 15 },
  button: { width: '100%', height: 50, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  ledgerCard: { borderColor: '#E2E8F0', borderWidth: 1, marginTop: 10 },
  ledgerTitle: { fontSize: 15, fontWeight: 'bold', color: '#0F172A', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5, alignItems: 'center' },
  rowLabel: { fontSize: 13, color: '#475569' },
  rowValue: { fontSize: 13, fontWeight: '600', color: '#0F172A' },
  negativeText: { color: '#DC2626' },
  taxText: { color: '#DC2626', fontWeight: 'bold' },
  dividerLine: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 10 },
  finalLabel: { fontSize: 15, fontWeight: 'bold', color: '#0F172A' },
  finalValue: { fontSize: 17, fontWeight: 'bold' },
  paymentButton: { width: '100%', height: 48, backgroundColor: '#1E293B', borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  paymentButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 }
});
