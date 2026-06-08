import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const Paciente = ({
    item,
    setModalVisible,
    setPaciente,
    setModalPaciente,
}) => {
  return (
    <Pressable
      onLongPress={() => {
        setModalPaciente(true)
        setPaciente(item)
      }}
    >
      <View style={styles.contenedor}>
        <Text style={styles.label}>Paciente: </Text>
        <Text style={styles.texto}>{item.paciente}</Text>
        <Text style={styles.fecha}>{item.fecha}</Text>

        <View style={styles.contenedorBotones}>

          {/* ── Paso 2: El botón Editar guarda el objeto completo en el estado
               global y abre el Formulario. El useEffect en Formulario.js
               detectará el id y precargará todos los campos. ── */}
          <Pressable
            style={[styles.btn, styles.btnEditar]}
            onPress={() => {
              setPaciente(item)       // Carga el objeto completo en App.js
              setModalVisible(true)   // Abre el Formulario en modo edición
            }}
          >
            <Text style={styles.btnText}>Editar</Text>
          </Pressable>

          <Pressable
            style={[styles.btn, styles.btnEliminar]}
            onPress={() => {
              // aquí va tu lógica de eliminar
            }}
          >
            <Text style={styles.btnText}>Eliminar</Text>
          </Pressable>

        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#FFF',
        padding: 20,
        borderBottomColor: '#94a388',
        borderBottomWidth: 1
    },
    label: {
        color: '#374151',
        textTransform: 'uppercase',
        fontWeight: '700',
        marginBottom: 10
    },
    texto: {
        color: '#374151',
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 10
    },
    fecha: {
        color: '#374151'
    },
    contenedorBotones: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20
    },
    btn: {
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderRadius: 5
    },
    btnEditar: {
        backgroundColor: '#F59E0B'
    },
    btnEliminar: {
        backgroundColor: '#EF4444'
    },
    btnText: {
        textTransform: 'uppercase',
        fontWeight: '700',
        fontSize: 12,
        color: '#FFF'
    }
})

export default Paciente