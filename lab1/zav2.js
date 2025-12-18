import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DataTypesExample = () => {
  // 1. Число 12
  const int12 = 12;

  // 2. Ціле десяткове число -100
  const intMinus100 = -100;

  // 3. Ціле шістнадцяткове число, що рівне 128
  const hex128 = 0x80;

  // 4. Мінімальне десяткове значення числа в межах 16-розрядної сітки
  const min16Bit = -32768;

  // 5. Максимальне десяткове значення числа в межах 64-розрядної сітки
  const max64Bit = 9223372036854775807;

  // 6. Число з плаваючою крапкою 10,235.34
  const floatNum = 10235.34;

  // 7. Символ "а"
  const charA = 'a';

  // 8. Рядок "Hello World"
  const helloWorld = 'Hello World';

  // 9. Істина
  const isTrue = true;

  // 10. Число 12 та його рядкове представлення "twelve"
  const number = 12;
  const numberString = 'twelve';

  return (
    <View style={styles.container}>
      <Text>1. int12: {int12}</Text>
      <Text>2. intMinus100: {intMinus100}</Text>
      <Text>3. hex128: {hex128}</Text>
      <Text>4. min16Bit: {min16Bit}</Text>
      <Text>5. max64Bit: {max64Bit}</Text>
      <Text>6. floatNum: {floatNum}</Text>
      <Text>7. charA: {charA}</Text>
      <Text>8. helloWorld: {helloWorld}</Text>
      <Text>9. isTrue: {isTrue ? 'true' : 'false'}</Text>
      <Text>10. number: {number}, numberString: {numberString}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 20,
  },
});

export default DataTypesExample;
