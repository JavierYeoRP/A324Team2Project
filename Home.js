import React from 'react';
import { View, Text, StyleSheet, ImageBackground, Button } from 'react-native';

export default function Home({ navigation }) {
  return (
    <ImageBackground
      source={require('./img/Mainpage/mainpage.jpg')} // Marina Barrage background
      style={styles.background}
    >
      <View style={styles.container}>
        {/* Title in the middle */}
        <Text style={styles.title}>Welcome to Marina Barage by Team 2</Text>

        {/* Buttons below the title */}
        <View style={styles.buttonContainer}>
          <Button
            title="Information"
            onPress={() => navigation.navigate('Information')}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Quiz"
            onPress={() => navigation.navigate('Quiz')}
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover', // ensures background image covers screen
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center', // centers content vertically
    alignItems: 'center',     // centers content horizontally
    backgroundColor: 'rgba(255,255,255,0.6)', // slight overlay for readability
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 10,
    width: '60%',
  },
});
