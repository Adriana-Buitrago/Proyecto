import { useEffect } from 'react';
import {
  NavigationContainer,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';
import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  ActivityIndicator,
  View,
} from 'react-native';

import EventsScreen from '../screens/EventsScreen';
import EquipmentScreen from '../screens/EquipmentScreen';
import EventDetailScreen from '../screens/EventDetailScreen';
import EquipmentDetailScreen from '../screens/EquipmentDetailScreen';
import EquipmentEditScreen from '../screens/EquipmentEditScreen';
import SavedScreen from '../screens/SavedScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import GitHubAuthScreen from '../screens/GitHubAuthScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { useSavedStore } from '../store/savedStore';
import { useAuthStore } from '../store/useAuthStore';
import { configureAuthApi } from '../services/authInterceptor';

import type { RootStackParamList } from '../types/navigation';

configureAuthApi(
  () => useAuthStore.getState().accessToken,
  () => useAuthStore.getState().refreshTokens()
);

type TabParamList = {
  Events: undefined;
  Equipment: undefined;
  Saved: undefined;
  Settings: undefined;
  Profile: undefined;
};

type AuthStackParamList = {
  Login: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
    </AuthStack.Navigator>
  );
}

function MainTabs() {
  const savedItems = useSavedStore((state) => state.savedItems);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: '#7C3AED',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          paddingBottom: 5,
          height: 60,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Events') {
            iconName = 'calendar-outline';
          } else if (route.name === 'Equipment') {
            iconName = 'volume-high-outline';
          } else if (route.name === 'Saved') {
            iconName = 'bookmark-outline';
          } else if (route.name === 'Profile') {
            iconName = 'person-circle-outline';
          } else {
            iconName = 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Events"
        component={EventsScreen}
        options={{ title: 'Eventos', tabBarLabel: 'Eventos' }}
      />

      <Tab.Screen
        name="Equipment"
        component={EquipmentScreen}
        options={{ title: 'Equipos', tabBarLabel: 'Equipos' }}
      />

      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          title: 'Equipos guardados',
          tabBarLabel: 'Guardados',
          tabBarBadge: savedItems.length > 0 ? savedItems.length : undefined,
          tabBarBadgeStyle: { backgroundColor: '#7C3AED' },
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Configuración', tabBarLabel: 'Ajustes' }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Mi perfil', tabBarLabel: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );
  const isLoading = useAuthStore((state) => state.isLoading);
  const restoreSession = useAuthStore(
    (state) => state.restoreSession
  );

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F8FAFC',
        }}
      >
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <Stack.Navigator>
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="EventDetail"
            component={EventDetailScreen}
            options={{ title: 'Detalle del evento' }}
          />

          <Stack.Screen
            name="EquipmentDetail"
            component={EquipmentDetailScreen}
            options={{ title: 'Detalle del equipo' }}
          />

          <Stack.Screen
            name="EquipmentEdit"
            component={EquipmentEditScreen}
            options={{ title: 'Editar equipo' }}
          />
        </Stack.Navigator>
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}



