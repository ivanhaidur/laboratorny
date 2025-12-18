import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const StringManipulation = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    let str = "Hello World. This is Swift programming language";
    const res = [];

    res.push(`1. Довжина рядка: ${str.length}`);

    let replacedStr = str.replace(/i/g, 'u');
    res.push(`2. Замінено 'i' на 'u': ${replacedStr}`);

    let chars = str.split('');
    [3, 6, 9].forEach(index => { chars[index] = ''; });
    let removedCharsStr = chars.join('');
    res.push(`3. Після видалення 4-го, 7-го, 10-го символів: ${removedCharsStr}`);

    let addedStr = str + ' (modified)';
    res.push(`4. Додано "(modified)": ${addedStr}`);

    res.push(`5. Рядок пустий? ${str.length === 0 ? 'true' : 'false'}`);

    let dotStr = str + '.';
    res.push(`6. Додано '.': ${dotStr}`);

    res.push(`7. Починається з "Hello"? ${str.startsWith('Hello')}`);

    res.push(`8. Закінчується на "world."? ${str.endsWith('world.')}`);

    let insertHyphen = str.slice(0, 10) + '-' + str.slice(10);
    res.push(`9. Вставлено "-" після 10-го символу: ${insertHyphen}`);

    let replacedSequence = str.replace('This is', 'It is');
    res.push(`10. Замінено "This is" на "It is": ${replacedSequence}`);

    let tenthChar = str[9]; // index with 0
    let fifteenthChar = str[14];
    res.push(`11. 10-й символ: ${tenthChar}, 15-й символ: ${fifteenthChar}`);

    let substring = str.slice(9, 14);
    res.push(`12. Підрядок 10-го до 15-го символу: "${substring}"`);

    setResults(res);
  }, []);

  return (
    <ScrollView style={styles.container}>
      {results.map((item, index) => (
        <Text key={index} style={styles.text}>{item}</Text>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 70,
  },
  text: {
    fontSize: 16,
    marginVertical: 5,
  },
});

export default StringManipulation;
