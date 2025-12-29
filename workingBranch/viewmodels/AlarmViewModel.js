import { deleteAlarmFromDB, getAlarmsFromDB } from "../database/Database";

export const getAlarms = (callback) => {
  getAlarmsFromDB(callback);
};

export const removeAlarm = (id, callback) => {
  deleteAlarmFromDB(id, callback);
};
