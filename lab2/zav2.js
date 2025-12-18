import React, { useState } from 'react';
import { View, Text, ScrollView, Button, StyleSheet } from 'react-native';

export default function App() {
  // 1. Множина символів
  const [chSet] = useState(new Set(['a', 'b', 'c', 'd']));

  // 2. Mutable множина
  const [mChSet, setMChSet] = useState(new Set(chSet));

  // Функції для роботи з mChSet
  const addE = () => setMChSet(prev => new Set([...prev, 'e']));

  const removeF = () => {
    const newSet = new Set(mChSet);
    const removed = newSet.has('f') ? 'f' : null;
    newSet.delete('f');
    alert('Видалений символ: ' + removed);
    setMChSet(newSet);
  };

  const removeDbyIndex = () => {
    const arr = Array.from(mChSet);
    const index = arr.indexOf('d');
    if (index !== -1) arr.splice(index, 1);
    setMChSet(new Set(arr));
  };

  const addA = () => setMChSet(prev => new Set([...prev, 'a']));

  // 5. Відсортована версія mChSet
  const srtChSet = Array.from(mChSet).sort();

  // 10. Множини aSet і bSet
  const [aSet] = useState(new Set(['One', 'Two', 'Three', 1, 2]));
  const [bSet] = useState(new Set([1, 2, 3, 'One', 'Two']));

  // 11. Спільні елементи
  const intersection = new Set([...aSet].filter(x => bSet.has(x)));

  // 12. Унікальні елементи
  const uniqueA = new Set([...aSet].filter(x => !bSet.has(x)));
  const uniqueB = new Set([...bSet].filter(x => !aSet.has(x)));

  // 13. Елементи, що не спільні
  const symmetricDiff = new Set([...uniqueA, ...uniqueB]);

  // 14. Об'єднання aSet та bSet
  const union = new Set([...aSet, ...bSet]);

  // 15. xSet, ySet, zSet, x1Set
  const xSet = new Set([2, 3, 4]);
  const ySet = new Set([1, 2, 3, 4, 5, 6]);
  const zSet = new Set([2, 3, 4]);
  const x1Set = new Set([5, 6, 7]);

  // 16. Перевірка включення
  const xInY = [...xSet].every(x => ySet.has(x));
  const yInX = [...ySet].every(x => xSet.has(x));

  // 17. Перевірка чи містить
  const xContainsY = xInY;
  const yContainsX = yInX;

  // 18. Перевірка рівності множин
  const xEqualsZ = xSet.size === zSet.size && [...xSet].every(v => zSet.has(v));

  // 19. Входить у zSet, але не рівна
  const xInZNotEqual = [...xSet].every(v => zSet.has(v)) && !xEqualsZ;

  // 20. Містить zSet, але не рівна
  const xContainsZNotEqual = [...zSet].every(v => xSet.has(v)) && !xEqualsZ;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>mChSet: {JSON.stringify(Array.from(mChSet))}</Text>
      <Text>Кількість елементів: {mChSet.size}</Text>
      <Button title="Вставити e" onPress={addE} />
      <Button title="Видалити f" onPress={removeF} />
      <Button title="Видалити d за індексом" onPress={removeDbyIndex} />
      <Button title="Вставити a" onPress={addA} />
      <Text>Відсортована mChSet: {JSON.stringify(srtChSet)}</Text>

      <Text style={styles.title}>aSet: {JSON.stringify(Array.from(aSet))}</Text>
      <Text>bSet: {JSON.stringify(Array.from(bSet))}</Text>
      <Text>Спільні елементи: {JSON.stringify(Array.from(intersection))}</Text>
      <Text>Унікальні aSet: {JSON.stringify(Array.from(uniqueA))}</Text>
      <Text>Унікальні bSet: {JSON.stringify(Array.from(uniqueB))}</Text>
      <Text>Не спільні елементи: {JSON.stringify(Array.from(symmetricDiff))}</Text>
      <Text>Об'єднання aSet ∪ bSet: {JSON.stringify(Array.from(union))}</Text>

      <Text style={styles.title}>xSet: {JSON.stringify(Array.from(xSet))}</Text>
      <Text>ySet: {JSON.stringify(Array.from(ySet))}</Text>
      <Text>zSet: {JSON.stringify(Array.from(zSet))}</Text>

      <Text>xSet входить у ySet? {xInY ? 'Так' : 'Ні'}</Text>
      <Text>ySet входить у xSet? {yInX ? 'Так' : 'Ні'}</Text>
      <Text>xSet містить ySet? {xContainsY ? 'Так' : 'Ні'}</Text>
      <Text>ySet містить xSet? {yContainsX ? 'Так' : 'Ні'}</Text>
      <Text>xSet = zSet? {xEqualsZ ? 'Так' : 'Ні'}</Text>
      <Text>xSet входить у zSet, але не рівна? {xInZNotEqual ? 'Так' : 'Ні'}</Text>
      <Text>xSet містить zSet, але не рівна? {xContainsZNotEqual ? 'Так' : 'Ні'}</Text>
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
