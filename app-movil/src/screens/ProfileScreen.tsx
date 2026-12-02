import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { useAuthStore } from '../store/useAuthStore';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  async function handleLogout() {
    try {
      await logout();
    } catch {
      Alert.alert('Error', 'No fue posible cerrar la sesión.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi perfil</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Usuario</Text>
        <Text style={styles.value}>{user?.username}</Text>

        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.value}>
          {user?.firstName} {user?.lastName}
        </Text>

        <Text style={styles.label}>Correo electrónico</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>

      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Cerrar sesión</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
  },
  label: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 12,
  },
  value: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#DC2626',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
