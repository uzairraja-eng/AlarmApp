
import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase({ name: 'alarms.db', location: 'default' });



export const createAlarmsTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS Alarms (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        alarmTime TEXT,
        requestCode INTEGER,
        isScheduled INTEGER DEFAULT 0,
        isTriggered INTEGER DEFAULT 0
      );`,
      [],
      () => console.log('Table created'),
      err => console.log('Table create error', err)
    );
  });
};






export const saveAlarmToDB = (time, requestCode, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO Alarms (alarmTime, requestCode, isScheduled) VALUES (?, ?, 0)',
      [time, requestCode],
      (tx, results) => {
        console.log('Alarm inserted successfully');
        const insertedId = results.insertId;
        callback(insertedId);
      },
      error => {
        console.log('Failed to insert alarm', error);
      }
    );
  });
};


export const updateAlarmInDB = (id, newTime,requestCode, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE Alarms SET alarmTime = ? , requestCode = ? , isScheduled = 0 WHERE id = ?',
      [newTime, requestCode, id],
      () => {
        console.log('Alarm updated in DB');
        callback && callback();
      },
      error => {
        console.log('Failed to update alarm', error);
      }
    );
  });
};



export const getAlarmsFromDB = (callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM Alarms ORDER BY alarmTime ASC',
      [],
      (tx, results) => {
        const rows = results.rows;
        let alarms = [];
        for (let i = 0; i < rows.length; i++) {
          alarms.push(rows.item(i));
        }
        callback(alarms);
      }
    );
  });
};

export const deleteAlarmFromDB = (id, successCallback) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM Alarms WHERE id = ?;',
      [id],
      () => {
        console.log('Alarm deleted');
        successCallback && successCallback();
      },
      error => console.log('Delete error', error)
    );
  });
};


export const dropAlarmsTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      'DROP TABLE IF EXISTS Alarms;',
      [],
      () => console.log('Table dropped'),
      error => console.log('Drop table error', error)
    );
  });
};


export const markAlarmScheduled = (id, isScheduled, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE Alarms SET isScheduled = ? WHERE id = ?',
      [isScheduled ? 1 : 0, id],
      () => {
        if (callback) callback();
      },
      error => console.log('Update scheduled flag error', error)
    );
  });
};


export const markAlarmTriggered = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE Alarms SET isScheduled = 0, isTriggered = 1 WHERE id = ?',
      [id],
      () => {
        console.log('Alarm marked as triggered');
        callback && callback();
      },
      error => console.log('Mark triggered error', error)
    );
  });
};



export const executeSql = (query, params = [], successCallback, errorCallback) => {
  db.transaction(tx => {
    tx.executeSql(
      query,
      params,
      (tx, results) => {
        successCallback && successCallback(results);
      },
      (tx, error) => {
        errorCallback && errorCallback(error);
      }
    );
  });
};



