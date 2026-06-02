import React, { useState } from 'react';
import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, TextInput, StyleSheet, Alert } from 'react-native';

// 1. Configuración de Parámetros (Props)
const Formulario = ({ modalVisible, cerrarModal, pacientes, setPacientes }) => {  
  const [paciente, setPaciente] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [sintomas, setSintomas] = useState('');

  const handlerCita = () => {
      if([paciente, propietario, email, telefono, fecha, sintomas].includes('')){
        Alert.alert('Error', 'Todos los campos son obligatorios');
        return;
      }

      const nuevoPaciente = {
        id: Date.now().toString(),
        paciente,
        propietario,
        email,
        telefono,
        fecha,
        sintomas
      };

      setPacientes([...pacientes, nuevoPaciente]);

   
      setPaciente('');
      setPropietario('');
      setEmail('');
      setTelefono('');
      setFecha('');
      setSintomas('');


      cerrarModal();
  }

  return (
    <Modal visible={modalVisible} animationType="slide"> 
      <SafeAreaView style={styles.formulario}>
        <ScrollView keyboardShouldPersistTaps="handled">
         
          <Text style={styles.titulo}>Nueva Cita</Text>

          <Pressable
            style={styles.btnCancelar}
            onPress={cerrarModal}  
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
              keyboardType="default"
              autoCapitalize="words" 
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
              keyboardType="default"
              autoCapitalize="words" 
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
              autoCorrect={false} 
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
                keyboardType="numbers-and-punctuation" 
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
              keyboardType="default"
              autoCapitalize="sentences" 
            />
          </View>

          <Pressable style={styles.btnGuardar} onPress={handlerCita}>
            <Text style={styles.btnGuardarTexto}>Guardar Cita</Text>
          </Pressable>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 30,
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
  },
  campo: {
    marginTop: 10,
    marginHorizontal: 30,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  inputSintomas: {
    height: 100,
    textAlignVertical: 'top', // Alinea el texto multilínea arriba en Android
  },
  formulario: {
    backgroundColor: "#6D28D9",
    flex: 1,
  },
  btnCancelar: {
    marginVertical: 30,
    backgroundColor: "#5827A4",
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
  },
  btnCancelarTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
  btnGuardar: {
    marginVertical: 50,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnGuardarTexto: {
    color: "#5827A4",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
});

export default Formulario;