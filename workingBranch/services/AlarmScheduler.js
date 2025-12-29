import { getAlarmsFromDB } from '../database/Database';
import { scheduleExactAlarm } from './AlarmService';
import { markAlarmScheduled } from '../database/Database';



export const scheduleNextAvailableAlarm = () => {
  getAlarmsFromDB((alarms) => {
    const nextAlarm = alarms.find(a => a.isScheduled === 0 && a.isTriggered === 0);
const nextAlarmTime = new Date(nextAlarm.alarmTime).getTime();
    if (nextAlarm) {
      scheduleExactAlarm(new Date(nextAlarm.alarmTime).getTime(), nextAlarm.requestCode);
      markAlarmScheduled(nextAlarm.id, true);
      console.log('Next Alarm Scheduled at:', new Date(nextAlarmTime).toLocaleString());
    }
  });
};
