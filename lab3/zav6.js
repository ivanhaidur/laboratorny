import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Button, Alert } from 'react-native';
export default function CirclePointAnalyzer() {
  const [circlesInput, setCirclesInput] = useState('');
  const [pointInput, setPointInput] = useState('');
  const [result, setResult] = useState(null); 
  const isPointInCircle = (circle, point) => {
    const dx = point.x - circle.x;
    const dy = point.y - circle.y;
    return dx * dx + dy * dy <= circle.r * circle.r;
  };

  const analyzePoint = () => {
    if (!circlesInput.trim() || !pointInput.trim()) {
      Alert.alert("Помилка", "Введіть кола та точку у правильному форматі");
      return;
    }

    try {
      const circlesArr = circlesInput.split(';').map(c => {
        const parts = c.split(',').map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) throw new Error("Невірний формат кола");
        return { x: parts[0], y: parts[1], r: parts[2] };
      });
      const pointParts = pointInput.split(',').map(Number);
      if (pointParts.length !== 2 || pointParts.some(isNaN)) {
        Alert.alert("Помилка", "Точка має бути у форматі x,y");
        return;
      }
      const point = { x: pointParts[0], y: pointParts[1] };

      let maxCircle = null;
      circlesArr.forEach(circle => {
        if (isPointInCircle(circle, point)) {
          if (!maxCircle || circle.r > maxCircle.r) {
            maxCircle = circle;
          }
        }
      });

      if (maxCircle) setResult(maxCircle);
      else setResult(false); // точка не входить у жодне коло
    } catch (err) {
      Alert.alert("Помилка", err.message);
    }
  };
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={true}>
        <View style={styles.block}>
          <Text style={styles.title}>Завдання №6 — Перевірка належності точки колу</Text>
          <Text style={styles.text}>Введіть масив кіл (x,y,r;x,y,r;...):</Text>
          <TextInput
            style={styles.input}
            placeholder="Наприклад: 0,0,5;2,2,3"
            value={circlesInput}
            onChangeText={setCirclesInput}
          />

          <Text style={styles.text}>Введіть точку (x,y):</Text>
          <TextInput
            style={styles.input}
            placeholder="Наприклад: 1,1"
            value={pointInput}
            onChangeText={setPointInput}
          />
          <Button title="Перевірити" onPress={analyzePoint} />
          {result && result !== false && (
            <View style={styles.outputBox}>
              <Text style={styles.result}>Найбільше коло, у яке входить точка:</Text>
              <Text style={styles.text}>x: {result.x}</Text>
              <Text style={styles.text}>y: {result.y}</Text>
              <Text style={styles.text}>r: {result.r}</Text>
            </View>
          )}

          {result === false && (
            <View style={styles.outputBox}>
              <Text style={styles.result}>Точка не входить у жодне коло</Text>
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
    marginBottom: 12,
  },
  outputBox: {
    marginTop: 15,
  },
  result: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333366',
    marginBottom: 8,
  },
});
