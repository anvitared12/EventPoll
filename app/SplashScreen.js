import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text, View, Image } from 'react-native';
import * as Font from 'expo-font';

const FadeInView = (props) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 4000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={{
        ...props.style,
        opacity: fadeAnim,
      }}
    >
      {props.children}
    </Animated.View>
  );
};

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    Font.loadAsync({
      RoarGuroes: require('../assets/fonts/Roar Guroes.otf'),

    }).then(() => setFontsLoaded(true));
  }, []);

  if (!fontsLoaded) return null;

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',  
        backgroundColor: '#fff',
      }}
    >
      <FadeInView
        style={{
          alignItems: 'center',    
          flexDirection: 'column', 
        }}
      >
        <Text
          style={{
            fontFamily: 'RoarGuroes',
            fontSize: 28,
            textAlign: 'center',
            color: '#215F0E',
            marginBottom: 10,
          }}
        >
          Event
        </Text>

        <Image
          source={require('./images/image.png')}
          style={{
            width: 120,
            height: 50,
            resizeMode: 'contain',
            marginVertical: 10,
          }}
        />

        <Text
          style={{
            fontFamily: 'RoarGuroes',
            fontSize: 28,
            textAlign: 'center',
            color: '#215F0E',
            marginTop: 10,
          }}
        >
          Pulse
        </Text>
      </FadeInView>
    </View>
  );
}
