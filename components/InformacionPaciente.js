import React from 'react'
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native'

const InformacionPaciente = ({ paciente, setPaciente, setModalPaciente }) => {

  const handleCerrar = () => {
    setPaciente({})
    setModalPaciente(false)
  }

  return (
    <Modal
      animationType="slide"
      visible={true}
    >
      <SafeAreaView style={styles.fondo}>

        {/* ── Título ── */}
        <Text style={styles.titulo}>
          Informacion <Text style={styles.tituloBold}>Paciente</Text>
        </Text>

        {/* ── Botón X Cerrar ── */}
        <Pressable style={styles.btnCerrar} onPress={handleCerrar}>
          <Text style={styles.btnCerrarTexto}>X Cerrar</Text>
        </Pressable>

        {/* ── Tarjeta blanca con los campos ── */}
        <View style={styles.tarjeta}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Campo etiqueta="Nombre:"      valor={paciente?.paciente} />
            <Campo etiqueta="Propietario:" valor={paciente?.propietario} />
            <Campo etiqueta="Email:"       valor={paciente?.email} />
            <Campo etiqueta="Teléfono:"    valor={paciente?.telefono} />
            <Campo etiqueta="Fecha Alta:"  valor={paciente?.fecha} />
            <Campo etiqueta="Síntomas:"    valor={paciente?.sintomas} multiline />
          </ScrollView>
        </View>

      </SafeAreaView>
    </Modal>
  )
}

// ── Componente de campo individual ──────────────────────────────────────────
const Campo = ({ etiqueta, valor, multiline = false }) => (
  <View style={styles.campo}>
    <Text style={styles.etiqueta}>{etiqueta}</Text>
    <Text style={[styles.valor, multiline && styles.valorMultiline]}>
      {valor || '—'}
    </Text>
  </View>
)

// ── Estilos ─────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({

  // Fondo naranja que ocupa toda la pantalla
  fondo: {
    flex: 1,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 24,
  },

  // Título superior
  titulo: {
    fontSize: 28,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  tituloBold: {
    fontWeight: '900',
  },

  // Botón X CERRAR
  btnCerrar: {
    backgroundColor: '#D97706',   // naranja oscuro (un tono más bajo que el fondo)
    borderRadius: 10,
    paddingVertical: 16,
    marginBottom: 28,
  },
  btnCerrarTexto: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // Tarjeta blanca
  tarjeta: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 8,
    flex: 1,             // ocupa el espacio restante sin desbordar
    marginBottom: 24,
  },

  // Cada fila de campo
  campo: {
    marginVertical: 10,
  },

  // Etiqueta en mayúsculas pequeñas y gris
  etiqueta: {
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 11,
    color: '#6B7280',
    letterSpacing: 0.8,
    marginBottom: 2,
  },

  // Valor del campo en grande y oscuro
  valor: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111827',
  },

  // Síntomas con wrap normal (no corta el texto)
  valorMultiline: {
    fontSize: 20,
    lineHeight: 28,
  },
})

export default InformacionPaciente