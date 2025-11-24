// Information.js
import React from 'react';
import { View, Text, Image, SectionList, StyleSheet, Button } from 'react-native';
import { INFORMATION_DATA } from './Data';
import { useNavigation } from '@react-navigation/native';

const Information = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={item.image} style={styles.image} resizeMode="cover" />
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={INFORMATION_DATA}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
      />
      <View style={styles.buttonContainer}>
        <Button title="Back to Home" onPress={() => navigation.navigate('Home')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f0f8ff',
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#2a5d84',
  },
  itemContainer: {
    marginBottom: 20,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 6,
    objectFit: 'contain'
  },
  description: {
    marginTop: 10,
    fontSize: 16,
    color: '#333333',
  },
  buttonContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
});

export default Information;
