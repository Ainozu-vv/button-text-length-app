import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CountItem({ text, buttonTitle, buttonColor, enabled }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>

      <Button
        title={buttonTitle}
        onPress={() => alert("A szöveg hossza " + text.length + " karakter")}
        color={buttonColor}
        disabled={!enabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  text: {
    fontSize: 18,
    paddingBottom: 15,
    textAlign: 'justify',
  },
});
