import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';

import * as WebBrowser from 'expo-web-browser';
import {
  makeRedirectUri,
  useAuthRequest,
  ResponseType,
  CodeChallengeMethod,
} from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const CLIENT_ID = process.env.EXPO_PUBLIC_GITHUB_CLIENT_ID ?? '';

const redirectUri = makeRedirectUri({
  scheme: 'djsonidoyluces',
  path: 'oauth',
});

const discovery = {
  authorizationEndpoint: 'https://github.com/login/oauth/authorize',
};

export default function GitHubAuthScreen() {
  const [message, setMessage] = useState(
    'Conecta tu cuenta de GitHub.'
  );

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: CLIENT_ID,
      responseType: ResponseType.Code,
      scopes: ['read:user', 'user:email'],
      redirectUri,
      usePKCE: true,
      codeChallengeMethod: CodeChallengeMethod.S256,
    },
    discovery
  );

  useEffect(() => {
    if (response?.type === 'success') {
      const code = response.params.code;

      if (code && request?.codeVerifier) {
        setMessage(
          'Autorización recibida correctamente. El intercambio del código debe realizarse desde un servidor seguro.'
        );

        Alert.alert(
          'Autorización recibida',
          'GitHub autorizó la solicitud. El siguiente paso es conectar el servidor para completar la autenticación.'
        );
      }
    } else if (response?.type === 'error') {
      setMessage('No fue posible completar la autorización.');
    } else if (response?.type === 'cancel') {
      setMessage('Autorización cancelada.');
    }
  }, [response, request]);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>DJ</Text>

      <Text style={styles.title}>Conectar con GitHub</Text>

      <Text style={styles.subtitle}>
        Autenticación OAuth 2.0 con PKCE
      </Text>

      <Pressable
        style={[
          styles.button,
          !request || !CLIENT_ID ? styles.disabled : null,
        ]}
        disabled={!request || !CLIENT_ID}
        onPress={() => promptAsync()}
      >
        {request ? (
          <Text style={styles.buttonText}>
            Continuar con GitHub
          </Text>
        ) : (
          <ActivityIndicator color="#FFFFFF" />
        )}
      </Pressable>

      {!CLIENT_ID && (
        <Text style={styles.error}>
          No se encontró el Client ID de GitHub.
        </Text>
      )}

      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 28,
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
    marginTop: 15,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginVertical: 25,
  },
  button: {
    backgroundColor: '#24292F',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  message: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 25,
  },
  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginTop: 15,
  },
});
