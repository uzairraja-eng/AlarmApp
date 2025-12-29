import PushNotification from 'react-native-push-notification';
import Strings from '../Strings';
import Constants from '../Constants';
PushNotification.configure({
  onNotification: function(notification) {
    console.log("NOTIFICATION:", notification);
  },
  requestPermissions: true,
});

export const createNotificationChannel = () => {
  PushNotification.createChannel(
    {
      channelId: Constants.channelID,
      channelName: Constants.channelName,
    },
    (created) => console.log(`createChannel returned '${created}'`)
  );
};

export const scheduleNotification = (alarmId, date) => {
  PushNotification.localNotificationSchedule({
    channelId: Constants.channelID,
    title: Strings.title,
    message: Strings.channelMsg,
    date: date,
    allowWhileIdle: true,
    playSound: true,
    id: String(alarmId)
  });
};
