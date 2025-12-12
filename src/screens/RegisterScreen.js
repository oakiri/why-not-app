import React, { useState } from 'react';
// 1. Importa KeyboardAvoidingView, ScrollView y Platform
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import StyledTextInput from '../components/StyledTextInput';
import StyledButton from '../components/StyledButton';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../api/firebase';

const RegisterSchema = Yup.object().shape({
  email: Yup.string().email('Email inválido').required('El email es obligatorio'),
  password: Yup.string().min(6, 'Debe tener al menos 6 caracteres').required('La contraseña es obligatoria'),
  confirmPassword: Yup.string().oneOf([Yup.ref('password'), null], 'Las contraseñas no coinciden').required('Confirma la contraseña'),
});

export default function RegisterScreen({ navigation }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handleRegister = async (values) => {
    // ... tu lógica de registro no cambia ...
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
        <Text style={styles.title}>Registro</Text>
        <Formik
          initialValues={{ email: '', password: '', confirmPassword: '' }}
          validationSchema={RegisterSchema}
          onSubmit={handleRegister}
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
              {errors.email && touched.email && <Text style={styles.errorText}>{errors.email}</Text>}
              
              <StyledTextInput
                placeholder="Contraseña"
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
                isPassword={true}
                isPasswordVisible={passwordVisible}
                onTogglePasswordVisibility={() => setPasswordVisible(!passwordVisible)}
              />
              {errors.password && touched.password && <Text style={styles.errorText}>{errors.password}</Text>}

              <StyledTextInput
                placeholder="Confirmar Contraseña"
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                value={values.confirmPassword}
                isPassword={true}
                isPasswordVisible={confirmPasswordVisible}
                onTogglePasswordVisibility={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
              />
              {errors.confirmPassword && touched.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
              
              <StyledButton title="Registrarse" onPress={handleSubmit} />
            </>
          )}
        </Formik>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>¿Ya tienes cuenta? Inicia sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// 3. Actualiza los estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
  },
  errorText: { color: 'red', width: '80%', marginTop: -5, marginBottom: 5, textAlign: 'left' },
  linkText: { color: '#000', marginTop: 20 },
});