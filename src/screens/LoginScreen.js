import React, { useState } from 'react';
// 1. Importa KeyboardAvoidingView, ScrollView y Platform
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import StyledTextInput from '../components/StyledTextInput';
import StyledButton from '../components/StyledButton';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../api/firebase';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Email inválido').required('El email es obligatorio'),
  password: Yup.string().required('La contraseña es obligatoria'),
});

export default function LoginScreen({ navigation }) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleLogin = async (values) => {
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
    } catch (error) {
      Alert.alert('Error de Login', 'El email o la contraseña son incorrectos.');
    }
  };

  return (
    // 2. Envuelve todo en KeyboardAvoidingView
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
        />

        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={handleLogin}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <>
              <StyledTextInput
                placeholder="Email"
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email && touched.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

              <StyledTextInput
                placeholder="Contraseña"
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
                isPassword={true}
                isPasswordVisible={passwordVisible}
                onTogglePasswordVisibility={() => setPasswordVisible(!passwordVisible)}
              />
              {errors.password && touched.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

              <StyledButton title="Iniciar Sesión" onPress={handleSubmit} />
            </>
          )}
        </Formik>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.linkText}>¿No tienes cuenta? Regístrate</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// 3. Actualiza los estilos
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa toda la pantalla
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1, // Permite que el contenido crezca
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 40,
  },
  errorText: { color: 'red', width: '80%', marginTop: -5, marginBottom: 5, textAlign: 'left' },
  linkText: { color: '#000', marginTop: 20 },
});