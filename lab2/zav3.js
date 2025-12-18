import React, { useState } from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Alert } from 'react-native';

export default function App() {
  // 1. Словник nDict
  const nDict = {
    '1': 'One',
    '2': 'Two',
    '3': 'Three',
    '4': 'Four',
    '5': 'Five',
  };

  // 4. Mutable словник mNDict на основі nDict
  const [mNDict, setMNDict] = useState({ ...nDict });

  // Функції для виконання пунктів
  const addElements = () => {
    setMNDict(prev => ({ ...prev, '6': 'Seven', '7': 'Six' }));
  };

  const updateElements = () => {
    setMNDict(prev => ({ ...prev, '6': 'Six', '7': 'Seven', '8': 'Eight' }));
  };

  const removeByKey5 = () => {
    setMNDict(prev => {
      const newDict = { ...prev };
      delete newDict['5'];
      return newDict;
    });
  };

  const removeByKey4 = () => {
    setMNDict(prev => {
      const newDict = { ...prev };
      delete newDict['4'];
      return newDict;
    });
  };

  const distance1to7 = () => {
    const keys = Object.keys(mNDict);
    const index1 = keys.indexOf('1');
    const index7 = keys.indexOf('7');
    const dist = Math.abs(index1 - index7);
    Alert.alert('Відстань між 1:One та 7:Seven', dist.toString());
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>nDict:</Text>
      <Text>{JSON.stringify(nDict)}</Text>

      <Text style={styles.title}>Значення за ключем 3: {nDict['3']}</Text>
      <Text>Значення за індексом ключа 4: {Object.values(nDict)[3]}</Text>

      <Text style={styles.title}>mNDict (mutable):</Text>
      <Text>{JSON.stringify(mNDict)}</Text>

      <Button title="Додати елементи 6:Seven та 7:Six" onPress={addElements} />
      <Button title="Оновити елементи 6,7,8" onPress={updateElements} />
      <Button title="Видалити елемент за ключем 5" onPress={removeByKey5} />
      <Button title="Видалити елемент за ключем 4" onPress={removeByKey4} />
      <Button title="Відстань між 1:One та 7:Seven" onPress={distance1to7} />

      <Text style={styles.title}>Масив ключів mNDict:</Text>
      <Text>{JSON.stringify(Object.keys(mNDict))}</Text>

      <Text style={styles.title}>Масив значень mNDict:</Text>
      <Text>{JSON.stringify(Object.values(mNDict))}</Text>

      <Text style={styles.title}>
        Кількість елементів: {Object.keys(mNDict).length}, Кількість ключів: {Object.keys(mNDict).length}, Кількість значень: {Object.values(mNDict).length}
      </Text>

      <Text style={styles.title}>Рядкове представлення словника:</Text>
      <Text>{JSON.stringify(mNDict)}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'flex-start',
    paddingTop: 100,
  },
  title: {
    fontWeight: 'bold',
    marginTop: 10,
  },
});
