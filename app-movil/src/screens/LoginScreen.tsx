import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/useAuthStore';

type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  GitHubAuth: undefined;
};

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');

  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);

  async function handleLogin() {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Atención', 'Ingresa usuario y contraseña.');
      return;
    }

    try {
      await login({ username: username.trim(), password });
    } catch {
      Alert.alert(
        'Error de autenticación',
        'No fue posible iniciar sesión. Verifica tus credenciales.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>DJ</Text>
      <Text style={styles.title}>DJ Sonido y Luces</Text>
      <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre de usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable
        style={styles.button}
        onPress={handleLogin}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        )}
      </Pressable>

      <Pressable
        style={styles.githubButton}
        onPress={() => navigation.navigate('GitHubAuth')}
      >
        <Text style={styles.githubText}>Continuar con GitHub</Text>
      </Pressable>

      <Pressable
        style={styles.registerButton}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.registerText}>Crear una cuenta</Text>
      </Pressable>

      <Text style={styles.footer}>
        Autenticación protegida mediante JWT
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F8FAFC',
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#7C3AED',
    textAlign: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 35,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    color: '#1E293B',
  },
  button: {
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  githubButton: {
    backgroundColor: '#24292F',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  githubText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  registerText: {
    color: '#7C3AED',
    fontSize: 15,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 20,
  },
});
