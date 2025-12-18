import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';

export default function CharAnalyzer() {
  const [inputChar, setInputChar] = useState('');
  const [result, setResult] = useState(null);

  const analyzeChar = (ch) => {
    if (!ch || ch.length === 0) {
      setResult(null);
      return;
    }

    const code = ch.codePointAt(0);

    const isDigit = code >= 48 && code <= 57;

    const isEnglishUpper = code >= 65 && code <= 90;
    const isEnglishLower = code >= 97 && code <= 122;
    const isEnglish = isEnglishUpper || isEnglishLower;

    const isUkrUpper =
      (code >= 1040 && code <= 1071) ||
      code === 1028 || code === 1030 || code === 1031 || code === 1168;

    const isUkrLower =
      (code >= 1072 && code <= 1103) ||
      code === 1108 || code === 1110 || code === 1111 || code === 1169;

    const isUkrainian = isUkrUpper || isUkrLower;

    const isLetter = isEnglish || isUkrainian;

    const isUpper = isEnglishUpper || isUkrUpper;
    const isLower = isEnglishLower || isUkrLower;

    setResult({
      symbol: ch,
      isDigit,
      isLetter,
      isEnglish,
      isUkrainian,
      isUpper,
      isLower
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={true}>
        <View style={styles.block}>
          <Text style={styles.title}>Завдання №3 — Аналізатор символа</Text>

          <Text style={styles.text}>Введіть символ для аналізу:</Text>

          <TextInput
            style={styles.input}
            maxLength={1}
            value={inputChar}
            onChangeText={(t) => {
              setInputChar(t);
              analyzeChar(t);
            }}
            placeholder="Введіть 1 символ"
          />

          {result && (
            <View style={styles.outputBox}>
              <Text style={styles.result}>Аналіз символа: '{result.symbol}'</Text>
              <Text style={styles.text}>Це цифра? — {result.isDigit ? 'Так' : 'Ні'}</Text>
              <Text style={styles.text}>Це літера? — {result.isLetter ? 'Так' : 'Ні'}</Text>
              <Text style={styles.text}>Англійська літера? — {result.isEnglish ? 'Так' : 'Ні'}</Text>
              <Text style={styles.text}>Українська літера? — {result.isUkrainian ? 'Так' : 'Ні'}</Text>
              <Text style={styles.text}>Великий регістр? — {result.isUpper ? 'Так' : 'Ні'}</Text>
              <Text style={styles.text}>Малий регістр? — {result.isLower ? 'Так' : 'Ні'}</Text>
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
    width: 150,
    marginBottom: 12,
  },
  outputBox: {
    marginTop: 12,
  },
  result: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333366',
    marginBottom: 8,
  },
});
