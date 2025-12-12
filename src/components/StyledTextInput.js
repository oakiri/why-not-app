// src/components/StyledTextInput.js
import React from 'react';
import { TextInput, StyleSheet, View, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Importamos los iconos

// Ahora el componente acepta más props para manejar la contraseña
export default function StyledTextInput({ isPassword, isPasswordVisible, onTogglePasswordVisibility, ...props }) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholderTextColor="#888"
        // Si es un campo de contraseña, su visibilidad dependerá del estado
        secureTextEntry={isPassword && !isPasswordVisible} 
        {...props}
      />
      {/* Si es un campo de contraseña, mostramos el icono */}
      {isPassword && (
        <TouchableOpacity onPress={onTogglePasswordVisibility} style={styles.icon}>
          <MaterialCommunityIcons 
            name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'} 
            size={24} 
            color="#888" 
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginVertical: 10,
  },
  input: {
    flex: 1, // El input ocupa todo el espacio posible
    height: 50,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  icon: {
    padding: 10, // Área para presionar fácilmente el icono
  },
});