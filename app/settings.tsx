import React from 'react';
import { View, Text, Switch, StyleSheet, Button } from 'react-native';
import { useTheme } from '../Context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Types/navigation';

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
};

export default function Settings({ navigation }: SettingsScreenProps) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.text, { color: theme.text }]}>Settings</Text>
      {['Notifications', 'Privacy', 'Language', 'Account'].map((item, index) => (
        <View key={index} style={[styles.settingItem, { backgroundColor: theme.card }]}>
          <Text style={{ color: theme.text }}>{item}</Text>
        </View>
      ))}
      <View style={styles.switchRow}>
        <Text style={{ color: theme.text }}>Dark Mode</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
      <Text style={{ color: theme.text }}>Current Mode: {isDark ? 'Dark' : 'Light'}</Text>
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  text: { fontSize: 20, marginBottom: 10 },
  settingItem: { padding: 15, borderRadius: 8, marginBottom: 10 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20 },
});
