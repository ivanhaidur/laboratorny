import React, { useState } from 'react';
import { View, Text, ScrollView, Button, TextInput, StyleSheet, Alert } from 'react-native';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState(null);

  // --------------------------
  // 1. Основна функція-калькулятор
  // --------------------------
  const calc = (x, y, opFunc) => {
    return opFunc(x, y);
  };

  // --------------------------
  // 2. Операції
  // --------------------------
  const add = (x, y) => x + y;

  const sub = (x, y) => x - y;

  const mul = (x, y) => x * y;

  const mod = (x, y) => x % y;

  // Піднесення до степеня БЕЗ Math.pow()
  const power = (x, y) => {
    if (y === 0) return 1;
    let r = 1;
    for (let i = 0; i < Math.abs(y); i++) r *= x;
    return y < 0 ? 1 / r : r;
  };

  // --------------------------
  // 3. Меню вибору операції
  // --------------------------
  const handleOperation = (type) => {
    const x = Number(a);
    const y = Number(b);

    if (isNaN(x) || isNaN(y)) {
      Alert.alert("Помилка", "Введіть коректні числа");
      return;
    }

    let res;
    switch (type) {
      case 'add': res = calc(x, y, add); break;
      case 'sub': res = calc(x, y, sub); break;
      case 'mul': res = calc(x, y, mul); break;
      case 'mod': res = calc(x, y, mod); break;
      case 'pow': res = calc(x, y, power); break;
    }

    setResult(res);
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >

        <View style={styles.block}>
          <Text style={styles.title}>5. Завдання — Калькулятор чисел</Text>

          <Text style={styles.text}>Введіть два числа:</Text>

          <TextInput
            style={styles.input}
            placeholder="Перше число"
            value={a}
            keyboardType="numeric"
            onChangeText={setA}
          />

          <TextInput
            style={styles.input}
            placeholder="Друге число"
            value={b}
            keyboardType="numeric"
            onChangeText={setB}
          />

          <Text style={[styles.text, { marginTop: 10 }]}>
            Виберіть дію:
          </Text>

          <Button title="Додавання (a + b)" onPress={() => handleOperation('add')} />
          <View style={{ height: 10 }} />
          <Button title="Віднімання (a - b)" onPress={() => handleOperation('sub')} />
          <View style={{ height: 10 }} />
          <Button title="Множення (a × b)" onPress={() => handleOperation('mul')} />
          <View style={{ height: 10 }} />
          <Button title="Остача від ділення (a % b)" onPress={() => handleOperation('mod')} />
          <View style={{ height: 10 }} />
          <Button title="Степінь (a^b)" onPress={() => handleOperation('pow')} />

          {result !== null && (
            <Text style={[styles.text, { marginTop: 20, fontSize: 18, fontWeight: '600' }]}>
              Результат: {String(result)}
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
