



import { NativeModules,DeviceEventEmitter } from 'react-native';
const { AlarmModule } = NativeModules;
import { getAlarmsFromDB,markAlarmTriggered } from '../database/Database';
import { scheduleNextAvailableAlarm } from './AlarmScheduler';
import Strings from '../Strings';
/**
 * Schedule an exact alarm at given time (in millis)
 * @param {number} timeInMillis - Alarm trigger time in milliseconds
 * @param {number} requestCode - Unique identifier for alarm (optional)
 */
export const scheduleExactAlarm = (timeInMillis, requestCode) => {
  if (AlarmModule) {
    AlarmModule.scheduleAlarm(timeInMillis, requestCode);
    console.log(`Alarm scheduled at ${timeInMillis} with requestCode ${requestCode}`);
  } else {
    console.log('AlarmModule not available');
  }
};

/**
 * Cancel an exact alarm by requestCode
 * @param {number} requestCode - Unique identifier for alarm
 */
export const cancelExactAlarm = (requestCode) => {
  if (AlarmModule) {
    AlarmModule.cancelAlarm(requestCode);
    console.log(`Alarm cancelled with requestCode ${requestCode}`);
  } else {
    console.log('AlarmModule not available');
  }
};
export const startAlarmEventListener = () => {

  DeviceEventEmitter.addListener(Strings.alarmTriggerd, (event) => {
    const requestCode = event.requestCode;
    console.log('Alarm Triggered with requestCode:', requestCode);

    // Get alarm by requestCode
    getAlarmsFromDB((alarms) => {
      const alarm = alarms.find(a => a.requestCode === requestCode);
      if (alarm) {
        // Mark as triggered in DB
        markAlarmTriggered(alarm.id, () => {
          console.log(`Alarm with id ${alarm.id} marked as triggered.`);
scheduleNextAvailableAlarm();
        });
      } else {
        console.log('Alarm not found in DB for requestCode:', requestCode);
      }
    });
  });
};