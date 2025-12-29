import React, { useState } from 'react';
import { View, Text, Alert, Platform, TouchableOpacity, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { addAlarm ,updateAlarm} from '../models/AlarmModel';
import Strings from '../Strings';
import Colors from '../Color';
import Constants from '../Constants';

const AddAlarmScreen = ({ navigation ,route}) => {
  
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('date');
const isEdit = route.params?.isEdit || false;
  const existingAlarm = route.params?.alarm;

  const [date, setDate] = useState(isEdit ? new Date(existingAlarm.alarmTime) : new Date());
  const generateUniqueRequestCode = () => Math.floor(Date.now() % Constants.time_1000000);
  const requestCode = generateUniqueRequestCode();

const onDateTimeChange = (event, selectedValue) => {
  if (selectedValue) {
    const currentDate = new Date(selectedValue);

    if (pickerMode === 'date') {
      const newDate = new Date(currentDate);
      newDate.setHours(date.getHours());
      newDate.setMinutes(date.getMinutes());
      setDate(newDate);

      // Open time picker after date is selected
      setPickerMode('time');
      setShowPicker(true);
    } else {
      const newDate = new Date(date);
      newDate.setHours(currentDate.getHours());
      newDate.setMinutes(currentDate.getMinutes());

      const now = new Date();
      const diff = (newDate.getTime() - now.getTime()) / Constants.time_60000;

      if (diff < 1) {
        Alert.alert(Strings.invalidTime, Strings.pleaseSelectAhead10Min);
        setShowPicker(false); // Close picker
        return; // Do not set invalid date
      }

      setDate(newDate);
      setShowPicker(false);

      Alert.alert(
        Strings.timeSelected,
        `Alarm set for: ${newDate.toDateString()} at ${newDate.toLocaleTimeString([], {
          hour: Strings.digit,
          minute: Strings.digit,
        })}`
      );
    }
  } else {
    setShowPicker(false);
  }
};





const validateAndSave = () => {
 

  if (isEdit) {
    updateAlarm(existingAlarm.id, date, requestCode, (error, result) => {
      if (error) {
        Alert.alert(Strings.error, Strings.failToUpdate);
      } else {
       Alert.alert(Strings.success, Strings.alarmUpdateSuccessfuly, [
        { text: Strings.ok, onPress: () => navigation.goBack() },
      ]);
      }
    });
  } else {
    addAlarm(date, requestCode, () => {
      Alert.alert(Strings.success, Strings.alarmAddSuccessfuly, [
        { text: Strings.ok, onPress: () => navigation.goBack() },
      ]);
    });
  }
};



  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{Strings.addNewALarm}</Text>

      <Text style={styles.label}>{Strings.selectedDateTime}</Text>
      <Text style={styles.value}>
        {date.toDateString()} at {date.toLocaleTimeString([], { hour: Strings.digit, minute: Strings.digit })}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setPickerMode('date');
          setShowPicker(true);
        }}
      >
        <Text style={styles.buttonText}>{Strings.pickDateTime}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode={pickerMode}
          is24Hour={false}
          display="default"
          minimumDate={pickerMode === 'date' ? new Date() : undefined}
          onChange={onDateTimeChange}
        />
      )}

      <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={validateAndSave}>
        <Text style={styles.saveButtonText}>{Strings.saveAlarm}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddAlarmScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: Colors.bg_FAFAFA,
  },
  heading: {
    fontSize: 26,
    fontWeight: '600',
    color: Colors.heading_212121,
    marginBottom: 30,
  },
  label: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 6,
    color: Colors.label_37474F,
  },
  value: {
    fontSize: 16,
    marginBottom: 12,
    color: Colors.value_546E7A,
  },
  button: {
    backgroundColor: Colors.buttonBg_1976D2,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: Colors.buttonText_FFFFFF,
    fontSize: 18,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: Colors.savrButton_388E3C,
    marginTop: 30,
  },
  saveButtonText: {
    color: Colors.saveButtonText_FFFFFF,
    fontSize: 20,
    fontWeight: '600',
  },
});
