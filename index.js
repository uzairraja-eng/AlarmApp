/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import Start from './workingBranch/Start';
import Constants from './workingBranch/Constants';
import Strings from './workingBranch/Strings';
import PushNotification from 'react-native-push-notification';
PushNotification.createChannel(
  {
    channelId: Constants.channelID,
    channelName:Constants.channelName,
    importance: 4,
    vibrate: true,
    soundName: 'default',
  },
  (created) => console.log(`createChannel returned '${created}'`)
);

AppRegistry.registerComponent(appName, () =>Start);
