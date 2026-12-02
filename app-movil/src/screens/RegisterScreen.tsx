import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';

const registerSchema = z.object({
  firstName: z.string().min(2, 'Ingresa tu nombre'),
  lastName: z.string().min(2, 'Ingresa tus apellidos'),
  email: z.email('Ingresa un correo válido'),
  username: z.string().min(3, 'Mínimo 3 caracteres'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      username: '',
      password: '',
    },
  });

  async function handleRegister(data: RegisterForm) {
    setIsLoading(true);

    try {
      await axios.post('https://dummyjson.com/users/add', {
        ...data,
        age: 18,
      });

      Alert.alert(
        'Registro enviado',
        'El servicio de prueba recibió los datos correctamente.'
      );
    } catch {
      Alert.alert(
        'Error',
        'No fue posible enviar el registro. Inténtalo nuevamente.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  function renderField(
    name: keyof RegisterForm,
    placeholder: string,
    secureTextEntry = false,
    keyboardType: 'default' | 'email-address' = 'default'
  ) {
    return (
      <View style={styles.field}>
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder={placeholder}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry={secureTextEntry}
              keyboardType={keyboardType}
              autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
            />
          )}
        />
        {errors[name] && (
          <Text style={styles.error}>{errors[name]?.message}</Text>
        )}
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>DJ</Text>
      <Text style={styles.title}>Crear cuenta</Text>
      <Text style={styles.subtitle}>Regístrate en DJ Sonido y Luces</Text>

      {renderField('firstName', 'Nombre')}
      {renderField('lastName', 'Apellidos')}
      {renderField('email', 'Correo electrónico', false, 'email-address')}
      {renderField('username', 'Nombre de usuario')}
      {renderField('password', 'Contraseña', true)}

      <Pressable
        style={styles.button}
        onPress={() => handleSubmit(handleRegister)()}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Registrarme</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 28,
    backgroundColor: '#F5F7FA',
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    color: '#172033',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#64748B',
    marginBottom: 25,
    marginTop: 8,
  },
  field: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
  },
  error: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

