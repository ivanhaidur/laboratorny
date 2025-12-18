import React, { useState } from 'react';
import { View, Text, ScrollView, Button, TextInput, StyleSheet } from 'react-native';

export default function App() {

  // Стан
  const [num, setNum] = useState('');
  const [result, setResult] = useState(null);

  // Функція обчислення факторіалу (без Math)
  const factorial = (n) => {
    if (n < 0) return null;
    let res = 1;
    for (let i = 1; i <= n; i++) {
      res *= i;
    }
    return res;
  };

  // Обробник натискання кнопки
  const calcFactorial = () => {
    const n = parseInt(num);

    if (isNaN(n)) {
      alert("Введіть коректне число");
      return;
    }

    setResult(factorial(n));
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >

        <View style={styles.block}>
          <Text style={styles.title}>Завдання №1 — Факторіал</Text>

          <Text style={styles.text}>
            Введіть число, факторіал якого потрібно обчислити:
          </Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Введіть n"
            value={num}
            onChangeText={setNum}
          />

          <Button title="Обчислити" onPress={calcFactorial} />

          {result !== null && (
            <Text style={[styles.text, { marginTop: 12 }]}>
              Результат: {result}
            </Text>
          )}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EBF7', 
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 40,
  },
  block: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    color: '#333366',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#444',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
  },
});
