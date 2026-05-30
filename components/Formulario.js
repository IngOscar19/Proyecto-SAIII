import React, { useState } from 'react'
import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native'

const Formulario = ({ modalVisible, setModalVisible }) => {  
  const [paciente, setPaciente] = useState('')
  const [propietario, setPropietario] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [fecha, setFecha] = useState('')
  const [sintomas, setSintomas] = useState('')

  return (
    <Modal visible={modalVisible} animationType="slide"> 
      <SafeAreaView style={styles.formulario}>
        <ScrollView
        keyboardShouldPersistTaps="handled"
        >
         
          <Text style={styles.titulo}>Nueva Cita</Text>

          <Pressable
            style={styles.btnCancelar}
            onPress={() => setModalVisible(false)}  
          >
            <Text style={styles.btnCancelarTexto}>X Cancelar</Text>
          </Pressable>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre Paciente</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre Paciente"
              placeholderTextColor={'#666'}
              value={paciente}
              onChangeText={setPaciente}
              maxLength={20}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre Propietario"
              placeholderTextColor={'#666'}
              value={propietario}
              onChangeText={setPropietario}
              maxLength={30}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Email Propietario"
              placeholderTextColor={'#666'}
              value={email}
              onChangeText={setEmail}
              maxLength={50}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              placeholder="Teléfono Propietario"
              placeholderTextColor={'#666'}
              value={telefono}
              onChangeText={setTelefono}
              maxLength={10}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Fecha Alta</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/YYYY"
              placeholderTextColor={'#666'}
              value={fecha}
              onChangeText={setFecha}
              maxLength={10}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.inputSintomas]}
              placeholder="Describe los síntomas"
              placeholderTextColor={'#666'}
              value={sintomas}
              onChangeText={setSintomas}
              maxLength={200}
              multiline={true}
              numberOfLines={4}
            />
          </View>

          <Pressable style={styles.btnGuardar}>
            <Text style={styles.btnGuardarTexto}>Guardar Cita</Text>
          </Pressable>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  formulario: {
    backgroundColor: "#6D28D9",
    flex: 1,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 30,
    color: '#FFF',
  },
  btnCancelar: {
    marginVertical: 10,
    marginHorizontal: 30,
    backgroundColor: '#5B21B6',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  btnCancelarTexto: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  campo: {
    marginTop: 10,
    marginHorizontal: 30,
  },
  label: {
    color: "#ffffff",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: '600',
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  inputSintomas: {
    height: 100,
    textAlignVertical: 'top',
  },
  btnGuardar: {
    marginVertical: 30,
    marginHorizontal: 30,
    backgroundColor: '#F59E0B',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  btnGuardarTexto: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
})

export default Formulario