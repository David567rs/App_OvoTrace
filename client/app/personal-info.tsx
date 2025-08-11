import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import { getProfile, updateProfileRequest } from './services/auth';

export default function PersonalInfo() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        try {
          const data = await getProfile();
          if (data) {
            setUsername(data.username || '');
            setEmail(data.email || '');
          }
        } catch (err) {
          console.error(err);
          Alert.alert('Error', 'No se pudo cargar la información');
        }
      };
      load();
    }, [])
  );

  const handleSave = async () => {
    try {
      await updateProfileRequest(username, email);
      Alert.alert('Éxito', 'Datos actualizados');
      router.back();
    } catch (err: any) {
      console.error(err);
      const msg = err?.response?.data?.message || 'Error al actualizar';
      Alert.alert('Error', msg);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#D68D3B" />
      </TouchableOpacity>

      <ScrollView style={styles.inner} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Información Personal</Text>
          <Text style={styles.subtitle}>Actualiza tu información personal</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nombre</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#D68D3B" style={styles.inputIcon} />
            <TextInput
              value={username}
              onChangeText={setUsername}
              style={styles.inputWithIcon}
              placeholder="Ingresa tu nombre completo"
              placeholderTextColor="#999"
            />
          </View>

          <Text style={styles.label}>Correo Electrónico</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#D68D3B" style={styles.inputIcon} />
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.inputWithIcon}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="correo@ejemplo.com"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.boton} onPress={handleSave}>
            <Text style={styles.botonTexto}>Guardar Cambios</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  backButton: {
    position: 'absolute',
    top: 48,
    left: 20,
    padding: 8,
    zIndex: 1,
  },
  header: {
    marginTop: 80,
    marginBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    textAlign: 'center',
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
  form: {
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    marginBottom: 4,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8e8e8',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  inputIcon: {
    marginRight: 10,
  },
  inputWithIcon: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 12,
    color: '#333',
  },
  boton: {
    backgroundColor: '#D68D3B',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    minWidth: 280,
    alignItems: 'center',
    alignSelf: 'center',
  },
  botonTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    gap: 8,
  },
});