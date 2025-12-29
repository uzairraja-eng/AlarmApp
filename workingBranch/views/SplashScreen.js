import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, StatusBar } from 'react-native';
import ImageUrl from './ImageUrl';
import Colors from '../Color';
import Routes from '../Routes';
import Strings from '../Strings';
import Constants from '../Constants';
export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace(Routes.Home);
    }, Constants.Splash_Time);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <View style={styles.logoContainer}>
        <Image 
          source={ImageUrl.imageurl}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>{Strings.wellcome}</Text>
      </View>
      <Text style={styles.subtitle}>{Strings.profile}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textWhite_ecf0f1
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textGrey_ccc,
    textAlign: 'center',
    marginTop: 10,
  },
});
