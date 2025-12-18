import React, { useState } from 'react';
import { View, Text, ScrollView, Button, StyleSheet } from 'react-native';

export default function App() {
  // 1. Масив перших 10 чисел Фібоначчі
  const [fibArray] = useState([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);

  // 2. Масив у зворотному порядку
  const [revArray] = useState([...fibArray].reverse());

  // 3. Масив простих чисел до 100
  const [snglArray] = useState(() => {
    const primes = [];
    for (let number = 2; number <= 100; number++) {
      let isPrime = true;
      for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) primes.push(number);
    }
    return primes;
  });

  // 7. Масив rptArray з 10 елементів, рівних 10-му елементу snglArray
  const [rptArray] = useState(Array(10).fill(snglArray[9]));

  // 8. Масив непарних чисел від 0 до 10
  const [oddArray, setOddArray] = useState([1, 3, 5, 7, 9]);

  // Функції для операцій з oddArray
  const addNumbers = () => setOddArray(prev => [...prev, 11, 15, 17, 19]);
  const insert13 = () => {
    setOddArray(prev => {
      const index11 = prev.indexOf(11);
      const newArr = [...prev];
      if (index11 !== -1) newArr.splice(index11 + 1, 0, 13);
      return newArr;
    });
  };
  const remove5to8 = () => {
    setOddArray(prev => {
      const newArr = [...prev];
      newArr.splice(4, 3); // 5-й по 7-й елементи
      return newArr;
    });
  };
  const removeLast = () => {
    setOddArray(prev => {
      const newArr = [...prev];
      const last = newArr.pop();
      alert("Видалений останній елемент: " + last);
      return newArr;
    });
  };
  const replace2toEnd = () => {
    setOddArray(prev => {
      const newArr = [...prev];
      if (newArr.length >= 2) {
        newArr.splice(1, newArr.length - 1, 2, 3, 4);
      }
      return newArr;
    });
  };
  const remove3 = () => {
    setOddArray(prev => {
      const index3 = prev.indexOf(3);
      const newArr = [...prev];
      if (index3 !== -1) newArr.splice(index3, 1);
      return newArr;
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>fibArray: {JSON.stringify(fibArray)}</Text>
      <Text style={styles.title}>revArray: {JSON.stringify(revArray)}</Text>
      <Text style={styles.title}>snglArray (прості числа до 100)</Text>
      <Text>{JSON.stringify(snglArray)}</Text>
      <Text>Кількість елементів: {snglArray.length}</Text>
      <Text>10-й елемент: {snglArray[9]}</Text>
      <Text>Підмасив 15–20 елементи: {JSON.stringify(snglArray.slice(14, 20))}</Text>
      <Text>rptArray: {JSON.stringify(rptArray)}</Text>
      <Text>oddArray: {JSON.stringify(oddArray)}</Text>

      <Button title="Додати числа 11,15,17,19" onPress={addNumbers} />
      <Button title="Вставити 13 після 11" onPress={insert13} />
      <Button title="Видалити 5–7 елементи" onPress={remove5to8} />
      <Button title="Видалити останній елемент" onPress={removeLast} />
      <Button title="Замінити елементи з 2-го по кінець на [2,3,4]" onPress={replace2toEnd} />
      <Button title="Видалити елемент 3" onPress={remove3} />
      <Text>Масив містить 3? {oddArray.includes(3) ? "Так" : "Ні"}</Text>
      <Text>Рядкове представлення oddArray: {oddArray.toString()}</Text>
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
