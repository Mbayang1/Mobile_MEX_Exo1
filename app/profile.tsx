import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTheme } from '../Context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Types/navigation';

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Profile'>;
};

export default function Profile({ navigation }: ProfileScreenProps) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, { color: theme.text }]}>Profile</Text>
      <Text style={[styles.text, { color: theme.text }]}>User: Mbayang Seck</Text>
      <Text style={[styles.text, { color: theme.text }]}>Email: mbaseck@example.com</Text>
      <Text style={[styles.text, { color: theme.text }]}>Theme: {isDark ? 'Dark' : 'Light'}</Text>
      <Button title="Toggle Theme" onPress={toggleTheme} color={theme.primary} />
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { fontSize: 18, marginBottom: 10 },
});
