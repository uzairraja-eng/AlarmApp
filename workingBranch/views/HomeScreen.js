import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { createAlarmsTable, getAlarmsFromDB } from '../database/Database';
import { useIsFocused } from '@react-navigation/native';
import { removeAlarm } from '../models/AlarmModel';
import { startAlarmEventListener } from '../services/AlarmService';
import Colors from '../Color';
import Routes from '../Routes';
import Strings from '../Strings';
import { DeviceEventEmitter } from 'react-native';
const HomeScreen = ({ navigation }) => {
  const [alarms, setAlarms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const isFocused = useIsFocused();

  useEffect(() => {
    createAlarmsTable();
    startAlarmEventListener();
  }, []);

  useEffect(() => {
    if (isFocused) fetchAlarms();
  }, [isFocused]);

  const fetchAlarms = () => {
      setRefreshing(true);
    setLoading(true);
    getAlarmsFromDB((result) => {
      setAlarms(result);
      setRefreshing(false);
      setLoading(false);
    });
  };

  const handleDelete = (id) => {
    Alert.alert(
      Strings.deleteAlarm,
      Strings.areYouSure,
      [
        { text: Strings.cancel, style: 'cancel' },
        {
          text: Strings.delete,
          onPress: () => {
            removeAlarm(id, (error) => {
              if (error) {
                Alert.alert(Strings.actionDenied, error);
              } else {
                fetchAlarms();
              }
            });
          },
          style: 'destructive',
        },
      ]
    );
  };

  
const renderItem = ({ item }) => (
  <View style={styles.alarmItem}>
    <Text style={styles.alarmText}>{new Date(item.alarmTime).toLocaleString()}</Text>
    <View style={{ flexDirection: 'row' }}>

      {item.isScheduled === 0 && item.isTriggered === 0 && (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: Colors.savrButton_388E3C }]}
          onPress={() => navigation.navigate(Routes.AddAlarmScreen, { isEdit: true, alarm: item })}
        >
          <Text style={styles.buttonText}>{Strings.edit}</Text>
        </TouchableOpacity>
      )}

      {/* Show Delete button if not scheduled */}
      {item.isScheduled === 0 && (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: Colors.buttonColor_E53935, marginLeft: 8 }]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.buttonText}>{Strings.delete}</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
);




  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{Strings.rescheduleAlarm}</Text>

      {loading ? (
        <ActivityIndicator size="large" color={Colors.activity_1976D2} />
      ) : (
        <FlatList
          data={alarms}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
           refreshing={refreshing}
  onRefresh={fetchAlarms}
          contentContainerStyle={alarms.length === 0 && styles.emptyContainer}
          ListEmptyComponent={() => (
            <Text style={styles.emptyText}>{Strings.noAlarmRescheduled}</Text>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate(Routes.AddAlarmScreen)}
      >
        <Text style={styles.addButtonText}>{Strings.addNewALarm}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.bg_FAFAFA,
  },
  heading: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 20,
    color: Colors.heading_212121,
  },
  alarmItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: Colors.alarmItemBg_E0F7FA,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 1,
  },
  alarmText: {
    fontSize: 16,
    color: Colors.label_37474F,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: Colors.emptyText_B0BEC5,
  },
  addButton: {
    backgroundColor: Colors.adButton_1976D2,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color:Colors.buttonText_FFFFFF,
    fontSize: 18,
    fontWeight: '500',
  },
  actionButton: {
  paddingVertical: 8,
  paddingHorizontal: 12,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
},
buttonText: {
  color: Colors.buttonText_FFFFFF,
  fontSize: 14,
  fontWeight: '500',
},

});

export default HomeScreen;
