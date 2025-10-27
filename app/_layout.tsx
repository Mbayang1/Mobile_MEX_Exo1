import { ThemeProvider } from '../Context/ThemeContext';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './index';
import Profile from './profile';
import Settings from './settings';

const Stack = createNativeStackNavigator();

export default function Layout() {
  return (
    <ThemeProvider>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Settings" component={Settings} />
      </Stack.Navigator>
    </ThemeProvider>
  );
}
