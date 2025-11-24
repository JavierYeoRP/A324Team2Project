import React, { useState } from 'react';
import { View, Text, Image, Alert, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, SectionList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
// Import QUIZ_DATA from Data.js
import { QUIZ_DATA } from './Data';

const QuestionItem = ({ questionData, selectedValue, onAnswerChange }) => {
  return (
    <View style={styles.questionBlock}>
      <Image
        source={questionData.image}
        style={styles.image}
        resizeMode="cover"
      />
      {/* Render unique question here */}
      <Text style={styles.promptText}>{questionData.question}</Text>
      <Picker
        selectedValue={selectedValue}
        onValueChange={onAnswerChange}
        style={styles.picker}
      >
        <Picker.Item label="Select an Option..." value="" />
        {questionData.options.map((option, index) => (
          <Picker.Item key={index} label={option} value={option} />
        ))}
      </Picker>
    </View>
  );
};

const QuizApp = ({ navigation }) => {
  const totalItems = QUIZ_DATA.reduce((sum, section) => sum + section.data.length, 0);
  const [answers, setAnswers] = useState(Array(totalItems).fill(''));

  const handleAnswerChange = (id, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[id - 1] = value;
    setAnswers(updatedAnswers);
  };

  const handleSubmit = () => {
    let score = 0;
    QUIZ_DATA.forEach(section => {
      section.data.forEach(item => {
        if (answers[item.id - 1] === item.correctAnswer) {
          score++;
        }
      });
    });

    let feedbackMessage = '';
    if (score === totalItems) {
      feedbackMessage = "Perfect! You have achieved full marks!";
    } else if (score >= 3) {
      feedbackMessage = `Almost there! You scored ${score} out of ${totalItems}.`;
    } else {
      feedbackMessage = `Tough Luck! You scored ${score} out of ${totalItems}.`;
    }
    Alert.alert("Quiz Results", feedbackMessage);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flexContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <SectionList
        sections={QUIZ_DATA}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <QuestionItem
            questionData={item}
            selectedValue={answers[item.id - 1]}
            onAnswerChange={(value) => handleAnswerChange(item.id, value)}
          />
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        contentContainerStyle={styles.scrollContent}
        ListHeaderComponent={
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Quiz</Text>
          </View>
        }
        ListFooterComponent={
          <View>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>Submit Answers</Text>
            </TouchableOpacity>

            {/* New button to return to Home.js */}
            <TouchableOpacity
              style={styles.returnButton}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.buttonText}>Return to Mainpage</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </KeyboardAvoidingView>
  );
};

export default QuizApp;

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  scrollContent: {
    padding: 20,
  },
  titleContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  icon: {
    marginRight: 10,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'left',
    color: '#004080',
    marginTop: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
    textAlign: 'center',
    backgroundColor: '#e0f7fa',
    padding: 5,
    borderRadius: 5,
  },
  questionBlock: {
    marginBottom: 25,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    objectFit: 'contain'
  },
  promptText: {
    fontSize: 16,
    marginVertical: 10,
    textAlign: 'center',
    color: '#333',
  },
  picker: {
    height: 60,
    width: '100%',
  },
  submitButton: {
    backgroundColor: '#008080',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  returnButton: {
    backgroundColor: '#004080',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 40,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
