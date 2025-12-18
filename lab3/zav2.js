import React, { useState } from 'react';
import { View, Text, ScrollView, Button, TextInput, StyleSheet, Alert } from 'react-native';

export default function App() {
  const [inputArr, setInputArr] = useState('');
  const [sortedArr, setSortedArr] = useState([]);

  // --- 1. Сортування бульбашкою (алгоритм за замовчуванням) ---
  const bubbleSort = (array) => {
    let arr = [...array];
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }

    return arr;
  };

  // --- 2. Сортування вибором ---
  const selectionSort = (array) => {
    let arr = [...array];
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      let minIndex = i;

      // пошук найменшого
      for (let j = i + 1; j < n; j++) {
        if (arr[j] < arr[minIndex]) {
          minIndex = j;
        }
      }

      // обмін
      let temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;
    }

    return arr;
  };

  // --- Обробник виклику ---
  const runSort = (algorithm = 'bubble') => {
    if (!inputArr.trim()) {
      Alert.alert("Помилка", "Введіть масив чисел через кому");
      return;
    }

    const arr = inputArr.split(',').map(n => Number(n.trim()));

    if (arr.some(isNaN)) {
      Alert.alert("Помилка", "Масив повинен містити тільки числа");
      return;
    }

    let result = algorithm === 'selection'
      ? selectionSort(arr)
      : bubbleSort(arr);

    setSortedArr(result);
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >

        <View style={styles.block}>
          <Text style={styles.title}>Завдання №2 — Сортування масиву</Text>

          <Text style={styles.text}>
            Введіть масив чисел через кому (наприклад: 5, 1, 8, 3):
          </Text>

          <TextInput
            style={styles.input}
            placeholder="5, 1, 8, 3"
            value={inputArr}
            onChangeText={setInputArr}
          />

          <Button title="Сортувати (Бульбашка — за замовчуванням)" onPress={() => runSort('bubble')} />
          <View style={{ height: 10 }} />
          <Button title="Сортувати (Вибором)" onPress={() => runSort('selection')} />

          {sortedArr.length > 0 && (
            <Text style={[styles.text, { marginTop: 15 }]}>
              Відсортований масив: {JSON.stringify(sortedArr)}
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
