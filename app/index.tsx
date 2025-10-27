import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTheme } from '../Context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Types/navigation';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function Home({ navigation }: HomeScreenProps) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, { color: theme.text }]}>Welcome!</Text>
      <Text style={[styles.text, { color: theme.text }]}>
        Current Theme: {isDark ? 'Dark' : 'Light'}
      </Text>
      <View style={styles.buttonContainer}>
        <Button title="Toggle Theme" onPress={toggleTheme} color={theme.primary} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} color={theme.primary} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Go to Settings" onPress={() => navigation.navigate('Settings')} color={theme.primary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { fontSize: 18, marginBottom: 10 },
  buttonContainer: { marginVertical: 5, width: '100%' },
});
