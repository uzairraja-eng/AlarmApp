import React,{useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './views/HomeScreen';
import AddAlarmScreen from './views/AddAlarmScreen';
import SplashScreen from './views/SplashScreen';
import Routes from './Routes';
import Strings from './Strings';


const Stack = createNativeStackNavigator();
const Start = () => {
  

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={Routes.Splash}>
         <Stack.Screen name={Routes.Splash} component={SplashScreen} />
        <Stack.Screen 
          name={Routes.Home}
          component={HomeScreen}
          options={{ title: Strings.alarmList_title }}
        />
        <Stack.Screen 
          name={Routes.AddAlarmScreen} 
          component={AddAlarmScreen}
          options={{ title: Strings.addNewAlarm_title }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Start;
