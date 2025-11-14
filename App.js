import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import CountItem from './CountItem';

export default function App() {
  const [titleText] = useState('Modern AI Technologies');

  const itemArray = [
    {
      text: 'ChatGPT is a large language model developed by OpenAI. It can answer questions, generate text, write code and assist in problem-solving across a wide range of topics.',
      buttonTitle: 'ChatGPT',
      buttonColor: '#5b8df7',
      enabled: true,
    },
    {
      text: 'Tesla Autopilot is an advanced driver-assistance system that uses neural networks, cameras and AI to support automatic lane keeping, adaptive cruise control and assisted driving.',
      buttonTitle: 'Tesla Autopilot',
      buttonColor: '#c21807',
      enabled: true,
    },
    {
      text: 'Midjourney is an AI image generator that transforms text prompts into unique, artistic images. It is widely used for design, concept art and creative experimentation.',
      buttonTitle: 'Midjourney',
      buttonColor: '#9c27b0',
      enabled: false,
    },
    {
      text: 'Boston Dynamics robots, such as Spot and Atlas, use AI to navigate complex environments, maintain balance, and perform tasks that require high precision and stability.',
      buttonTitle: 'Boston Dynamics',
      buttonColor: '#4caf50',
      enabled: true,
    },
  ];

  return (
    <LinearGradient
  colors={['#00c6ff', '#0072ff']}
  style={styles.container}>
    <ScrollView>
      <View>
        <Text style={styles.titleText}>{titleText}</Text>

        <View style={styles.logo}>
          <Image
            style={styles.tinyLogo}
            source={require('./img/chatgpt.jpeg')}
          />
        </View>

        {itemArray.map((item, key) => (
          <CountItem
            key={key}
            text={item.text}
            buttonTitle={item.buttonTitle}
            buttonColor={item.buttonColor}
            enabled={item.enabled}
          />
        ))}

        <View style={styles.logo}>
          <Image style={styles.midj} source={require('./img/midjourney.jpeg')} />
        </View>
      </View>
    </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  titleText: {
    fontSize: 40,
    fontWeight: 'bold',
    paddingBottom: 10,
    textAlign: 'center',
    color: 'black',
    paddingTop: 40,
  },
  tinyLogo: {
    width: 451,
    height: 300,
    resizeMode: 'contain'
  },
  logo: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  midj: {
    width: 588,
    height: 384,
    resizeMode: 'contain'
  },
});
