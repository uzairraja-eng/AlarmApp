import { getAlarmsFromDB,saveAlarmToDB,deleteAlarmFromDB,markAlarmScheduled } from "../database/Database";
import { scheduleExactAlarm } from '../services/AlarmService';
import { cancelExactAlarm } from "../services/AlarmService";
import { scheduleNextAvailableAlarm } from "../services/AlarmScheduler";
import { executeSql ,updateAlarmInDB} from "../database/Database";
import Strings from "../Strings";
export const addAlarm = (date, requestCode, callback) => {
  const alarmTime = date.toISOString();

  saveAlarmToDB(alarmTime, requestCode, (insertedId) => {
    getAlarmsFromDB((alarms) => {
      const isAnyScheduled = alarms.some(a => a.isScheduled === 1);
      if (!isAnyScheduled) {
        scheduleExactAlarm(new Date(alarmTime).getTime(), requestCode);
        markAlarmScheduled(insertedId, true);
      }
      callback(insertedId);
    });
  });
};





export const updateAlarm = (id, newDate, requestCode, callback) => {
  const alarmTime = newDate.toISOString();

  updateAlarmInDB(id, alarmTime,requestCode, () => {
  
   
callback && callback();
    
  });
};




export const getAlarms = (callback) => {
  getAlarmsFromDB(callback);
};



export const removeAlarm = (id, callback) => {
  getAlarmsFromDB((alarms) => {
    const alarmToDelete = alarms.find(a => a.id === id);

    if (!alarmToDelete) {
      callback && callback(Strings.alarmNotFound);
      return;
    }

    // 🚨 Ab sirf scheduled alarms pe restriction lagao
    if (alarmToDelete.isScheduled === 1) {
      callback && callback(Strings.cantDelete);
      return;
    }

    // Triggered alarm delete ho sakta hai
    cancelExactAlarm(alarmToDelete.requestCode);
    deleteAlarmFromDB(id, () => {
   
      callback && callback(null);
    });
  });
};




