import { View, Text, Modal, SafeAreaView, Pressable, TextInput, StyleSheet, Alert, ScrollView, Platform } from 'react-native'
import React, { useState, useEffect, createElement } from 'react'
import DateTimePicker from '@react-native-community/datetimepicker'

// ─── Paso 1 ───────────────────────────────────────────────────────────────────
// Se recibe `pacienteObj` (el paciente seleccionado desde App.js) y
// `setPacienteObj` para limpiarlo al cerrar.
const Formulario = ({ modalVisible, cerrarModal, pacientes, setPacientes, pacienteObj, setPacienteObj }) => {
  const [id, setId] = useState("")
  const [paciente, setPaciente] = useState("")
  const [propietario, setPropietario] = useState("")
  const [email, setEmail] = useState("")
  const [telefono, setTelefono] = useState("")
  const [fecha, setFecha] = useState("")
  const [sintomas, setSintomas] = useState("")

  // Estados para el DatePicker nativo (iOS/Android)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showPicker, setShowPicker] = useState(false)

  // ── Paso 1-A: Detección del modo Editar ─────────────────────────────────────
  // Cuando `pacienteObj` llega con un id válido, precargamos todos los campos.
  useEffect(() => {
    if (pacienteObj?.id) {
      setId(pacienteObj.id)
      setPaciente(pacienteObj.paciente)
      setPropietario(pacienteObj.propietario)
      setEmail(pacienteObj.email)
      setTelefono(pacienteObj.telefono)
      setFecha(pacienteObj.fecha)
      setSintomas(pacienteObj.sintomas)
    }
  }, [pacienteObj])

  // Indicador booleano para saber si estamos en modo edición
  const esModoEdicion = !!id

  // ── Ciclo de Limpieza de la Interfaz ────────────────────────────────────────
  const cerrarYLimpiar = () => {
    setId("")
    setPaciente("")
    setPropietario("")
    setEmail("")
    setTelefono("")
    setFecha("")
    setSintomas("")
    setSelectedDate(new Date())
    setShowPicker(false)
    // Limpiamos también el paciente global para que el formulario no
    // recargue datos viejos la próxima vez que se abra en modo "nuevo".
    setPacienteObj({})
    cerrarModal()
  }

  // ── Paso 1-B: Guardado dependiente del ID ───────────────────────────────────
  const handleCita = () => {
    if ([paciente, propietario, email, telefono, fecha, sintomas].includes("")) {
      Alert.alert("Error", "Todos los campos son obligatorios")
      return
    }

    if (esModoEdicion) {
      // MODO EDITAR: recorremos la lista y reemplazamos el registro que
      // coincide exactamente con el id editado.
      const pacientesActualizados = pacientes.map((p) =>
        p.id === id
          ? { id, paciente, propietario, email, telefono, fecha, sintomas }
          : p
      )
      setPacientes(pacientesActualizados)
    } else {
      // MODO NUEVO: insertamos el registro al final del arreglo.
      const nuevoPaciente = {
        id: Date.now().toString(),
        paciente,
        propietario,
        email,
        telefono,
        fecha,
        sintomas,
      }
      setPacientes([...pacientes, nuevoPaciente])
    }

    cerrarYLimpiar()
  }

  // Manejador para iOS/Android
  const onChangeNative = (event, selected) => {
    if (Platform.OS === 'android') {
      setShowPicker(false)
    }
    if (selected) {
      setSelectedDate(selected)
      setFecha(selected.toLocaleDateString())
    }
  }

  // Manejador para la Web (Recibe formato YYYY-MM-DD nativo del navegador)
  const onChangeWeb = (valorWeb) => {
    setFecha(valorWeb)
  }

  // Renderizador condicional seguro para Web
  const RenderWebDatePicker = () => {
    return createElement('input', {
      type: 'date',
      value: fecha,
      onChange: (event) => onChangeWeb(event.target.value),
      style: {
        padding: '15px',
        borderRadius: '10px',
        border: 'none',
        backgroundColor: '#FFF',
        fontSize: '16px',
        width: '100%',
        color: '#000',
        fontFamily: 'inherit',
        boxSizing: 'border-box'
      }
    })
  }

  return (
    <Modal animationType="slide" visible={modalVisible}>
      <SafeAreaView style={styles.formulario}>
        <ScrollView>

          {/* ── Paso 1-A: Título dinámico según el modo ── */}
          <Text style={styles.titulo}>
            {esModoEdicion
              ? <>Editar <Text style={styles.tituloBold}>Paciente</Text></>
              : <>Nueva <Text style={styles.tituloBold}>Cita</Text></>
            }
          </Text>

          <Pressable style={styles.btnCancelar} onPress={cerrarYLimpiar}>
            <Text style={styles.btnCancelarTexto}>✕ Cancelar</Text>
          </Pressable>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Paciente</Text>
            <TextInput style={styles.input} placeholder="Nombre del paciente" placeholderTextColor="#9ca3af" value={paciente} onChangeText={setPaciente} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Propietario</Text>
            <TextInput style={styles.input} placeholder="Nombre del propietario" placeholderTextColor="#9ca3af" value={propietario} onChangeText={setPropietario} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email de Contacto</Text>
            <TextInput style={styles.input} placeholder="email@ejemplo.com" placeholderTextColor="#9ca3af" keyboardType="email-address" value={email} onChangeText={setEmail} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono de Contacto</Text>
            <TextInput style={styles.input} placeholder="Tu teléfono" placeholderTextColor="#9ca3af" keyboardType="phone-pad" value={telefono} onChangeText={setTelefono} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Fecha Alta</Text>

            {Platform.OS === 'web' ? (
              <RenderWebDatePicker />
            ) : (
              <>
                <Pressable style={styles.inputPicker} onPress={() => setShowPicker(!showPicker)}>
                  <Text style={[styles.inputText, !fecha && styles.placeholderText]}>
                    {fecha ? fecha : "Selecciona Fecha..."}
                  </Text>
                  <Text style={styles.iconoCalendario}>📅</Text>
                </Pressable>

                {showPicker && (
                  <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={onChangeNative}
                    textColor="#FFF"
                  />
                )}
              </>
            )}
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top' }]} placeholder="Describe los síntomas" placeholderTextColor="#9ca3af" multiline numberOfLines={4} value={sintomas} onChangeText={setSintomas} />
          </View>

          {/* ── Paso 1-A: Texto del botón dinámico según el modo ── */}
          <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
            <Text style={styles.btnNuevaCitaTexto}>
              {esModoEdicion ? "Editar Paciente" : "Guardar Cita"}
            </Text>
          </Pressable>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  titulo: { fontSize: 30, fontWeight: "600", textAlign: "center", marginTop: 30, color: "#FFF" },
  tituloBold: { fontWeight: "900" },
  campo: { marginTop: 10, marginHorizontal: 30 },
  label: { color: "#FFF", marginBottom: 10, marginTop: 15, fontSize: 20, fontWeight: "600" },
  input: { backgroundColor: "#FFF", padding: 15, borderRadius: 10, fontSize: 16 },
  formulario: { backgroundColor: "#6D28D9", flex: 1 },
  btnCancelar: { marginVertical: 30, backgroundColor: "#5827A4", marginHorizontal: 30, padding: 15, borderRadius: 10 },
  btnCancelarTexto: { color: "#FFF", textAlign: "center", fontWeight: "900", fontSize: 16, textTransform: "uppercase" },
  btnNuevaCita: { marginVertical: 50, backgroundColor: "#F59E0B", paddingVertical: 15, marginHorizontal: 30, borderRadius: 10 },
  btnNuevaCitaTexto: { color: "#5827A4", textAlign: "center", fontWeight: "900", fontSize: 16, textTransform: "uppercase" },
  inputPicker: { backgroundColor: "#FFF", padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  inputText: { fontSize: 16, color: "#000" },
  placeholderText: { color: "#9ca3af" },
  iconoCalendario: { fontSize: 18 },
})

export default Formulario