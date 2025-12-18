import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';

export default function StringAnalyzer() {
  const [input, setInput] = useState('');
  const [freqTable, setFreqTable] = useState(null);

  const analyzeString = (str) => {
    const freq = {};

    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (freq[ch] === undefined) freq[ch] = 1;
      else freq[ch] += 1;
    }

    setFreqTable(freq);
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={true}
      >

        <View style={styles.block}>
          <Text style={styles.title}>Завдання №4 — Аналізатор рядка</Text>

          <Text style={styles.text}>Введіть рядок для аналізу:</Text>

          <TextInput
            style={styles.input}
            value={input}
            onChangeText={(text) => {
              setInput(text);
              analyzeString(text);
            }}
            placeholder="Введіть будь-який текст"
            multiline
          />

          {freqTable && (
            <View style={styles.tableBox}>
              <Text style={styles.tableTitle}>Результат аналізу:</Text>

              {Object.entries(freqTable).map(([char, count], index) => (
                <View key={index} style={styles.row}>
                  <Text style={styles.cell}>
                    Символ: {char === ' ' ? '(пробіл)' : `'${char}'`}
                  </Text>
                  <Text style={styles.cell}>Кількість: {count}</Text>
                </View>
              ))}
            </View>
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
    minHeight: 80,
    marginBottom: 12,
  },
  tableBox: {
    marginTop: 10,
  },
  tableTitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: '600',
    color: '#333366',
  },
  row: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  cell: {
    fontSize: 16,
    color: '#444',
  },
});
