import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTaxStore } from '../store/useTaxStore'; // Connected to the updated State Engine

export default function Welcome() {
  const [idInput, setIdInput] = useState('');
  const [error, setError] = useState('');
  
  // Extract the updated variables and actions out of your Zustand State Highway
  const { verifyNationalIdInCloud, setAuthSession, isLoading } = useTaxStore();

  async function handleLogin() {
    setError('');

    // Strict 12-Digit Numerical Pattern Constraint Verification Mask
    const idRegex = /^\d{12}$/;
    if (!idRegex.test(idInput)) {
      setError('❌ Input Mismatch: An authorized Ethiopian National ID (Fayda) must contain exactly 12 numeric digits.');
      return;
    }

    // Invoke the national ID database validation handler loop
    const result = await verifyNationalIdInCloud(idInput);

    if (!result.success) {
      // If it doesn't match a row item or fail the gate, block execution and alert user
      setError(result.errorMsg || 'Authentication Failed');
    } else {
      try {
        // If match is found, store session on device hardware and sync Zustand state variables
        await AsyncStorage.setItem('@taxbridge/nid', idInput);
        setAuthSession(idInput, result.errorMsg || 'Citizen Profile');
        
        // Pass the gate into your master functional dashboard views
        router.replace('/');
      } catch (e) {
        setError('System Storage Error: Failed to write identity variables.');
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaxBridge / ታክስብሪጅ</Text>
      <Text style={styles.subtitle}>Unified National Identity & Fiscal Gateway</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Enter 12-Digit National ID / ብሔራዊ መታወቂያ (ፋይዳ)</Text>
        <TextInput
          style={styles.input}
          placeholder="123456789012"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          maxLength={12} // Enforces 12 digits max
          editable={!isLoading}
          value={idInput}
          onChangeText={setIdInput}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity 
          style={[styles.button, isLoading && styles.disabledButton]} 
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Authenticate Session / አረጋግጥ</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#64748B', marginBottom: 32, textAlign: 'center' },
  card: { width: '100%', maxWidth: 360, backgroundColor: '#FFFFFF', padding: 24, borderRadius: 16, shadowColor: '#0F172A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 3 },
  label: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 12, textAlign: 'center', lineHeight: 18 },
  input: { width: '100%', height: 48, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, paddingHorizontal: 12, marginBottom: 16, backgroundColor: '#F8FAFC', color: '#0F172A', fontSize: 16, textAlign: 'center', fontWeight: 'bold', letterSpacing: 2 },
  button: { width: '100%', height: 52, backgroundColor: '#059669', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  disabledButton: { backgroundColor: '#A7F3D0' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  errorText: { color: '#DC2626', fontSize: 12, fontWeight: '500', marginBottom: 16, textAlign: 'center', lineHeight: 18 }
});
