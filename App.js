import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [text, setText] = useState('');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isCapitalized, setIsCapitalized] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  // Function to apply text transformations
  const getFormattedText = () => {
    let formattedText = text;

    if (isCapitalized) {
      formattedText = formattedText.toUpperCase();
    }

    return formattedText;
  };

  // Toggle functions
  const toggleBold = () => setIsBold(!isBold);
  const toggleItalic = () => setIsItalic(!isItalic);
  const toggleCapitalize = () => setIsCapitalized(!isCapitalized);
  const toggleUnderline = () => setIsUnderline(!isUnderline);

  // Copy to clipboard function
  const copyToClipboard = async () => {
    const textToCopy = getFormattedText();
    if (textToCopy) {
      await Clipboard.setStringAsync(textToCopy);
      Alert.alert('Success', 'Text copied to clipboard!');
    } else {
      Alert.alert('Error', 'No text to copy!');
    }
  };

  // Build text style based on formatting options
  const getTextStyle = () => {
    return {
      ...styles.textInput,
      fontWeight: isBold ? 'bold' : 'normal',
      fontStyle: isItalic ? 'italic' : 'normal',
      textDecorationLine: isUnderline ? 'underline' : 'none',
    };
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.title}>Text Formatter</Text>

      {/* Formatting Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, isBold && styles.buttonActive]}
          onPress={toggleBold}
        >
          <Text style={[styles.buttonText, isBold && styles.buttonTextActive]}>Bold</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isItalic && styles.buttonActive]}
          onPress={toggleItalic}
        >
          <Text style={[styles.buttonText, isItalic && styles.buttonTextActive]}>Italic</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isCapitalized && styles.buttonActive]}
          onPress={toggleCapitalize}
        >
          <Text style={[styles.buttonText, isCapitalized && styles.buttonTextActive]}>CAPS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isUnderline && styles.buttonActive]}
          onPress={toggleUnderline}
        >
          <Text style={[styles.buttonText, isUnderline && styles.buttonTextActive]}>Underline</Text>
        </TouchableOpacity>
      </View>

      {/* Text Input Area */}
      <TextInput
        style={getTextStyle()}
        placeholder="Enter your text here..."
        value={isCapitalized ? text.toUpperCase() : text}
        onChangeText={setText}
        multiline
        numberOfLines={10}
      />

      {/* Copy Button */}
      <TouchableOpacity
        style={styles.copyButton}
        onPress={copyToClipboard}
      >
        <Text style={styles.copyButtonText}>Copy to Clipboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 8,
  },
  button: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  buttonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  buttonTextActive: {
    color: '#fff',
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    minHeight: 200,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  copyButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  copyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
