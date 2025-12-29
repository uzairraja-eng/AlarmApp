import React from 'react';
import { View, Text, Button } from 'react-native';
import Strings from '../Strings';
export default function AlarmItem({ item, onDelete }) {
  return (
    <View style={{ flexDirection: 'row', padding: 10, justifyContent: 'space-between' }}>
      <Text>{item.date} {item.time}</Text>
      <Button title={Strings.delete} onPress={() => onDelete(item.id)} />
    </View>
  );
}
