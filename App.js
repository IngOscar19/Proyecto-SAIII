import { useState } from 'react';
import { StyleSheet, Text, SafeAreaView, Pressable, FlatList } from 'react-native';
import Formulario from './components/Formulario';
import Paciente from './components/Paciente';
import InformacionPaciente from './components/InformacionPaciente';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});
  const [modalPaciente, setModalPaciente] = useState(false);

  const cerrarModal = () => setModalVisible(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>
        Administrador de Citas{' '}
        <Text style={styles.tituloBold}>Veterinaria</Text>
      </Text>

     
      <Formulario
        modalVisible={modalVisible}
        cerrarModal={cerrarModal}
        pacientes={pacientes}
        setPacientes={setPacientes}
        pacienteObj={paciente}       
        setPacienteObj={setPaciente}  
      />

      
      {modalPaciente && (
        <InformacionPaciente
          paciente={paciente}
          setPaciente={setPaciente}
          setModalPaciente={setModalPaciente}
        />
      )}

      <Pressable
        style={styles.btnNuevaCita}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.btnTextoNuevaCita}>Nueva Cita</Text>
      </Pressable>

      {pacientes.length === 0 ? (
        <Text style={styles.noPacientes}>No hay pacientes aún</Text>
      ) : (
        <FlatList
          data={pacientes}
          style={styles.listado}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Paciente
              item={item}
              setModalVisible={setModalVisible}
              setPaciente={setPaciente}
              setModalPaciente={setModalPaciente}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#F3F4F6', flex: 1 },
  titulo: { textAlign: 'center', fontSize: 30, color: '#374151', fontWeight: '600' },
  tituloBold: { fontWeight: '900', color: '#6D28D9' },
  btnNuevaCita: { backgroundColor: '#6D28D9', padding: 15, marginTop: 30, marginHorizontal: 20, borderRadius: 10 },
  btnTextoNuevaCita: { textAlign: 'center', color: '#FFF', fontSize: 18, fontWeight: '900', textTransform: 'uppercase' },
  listado: { marginTop: 50, marginHorizontal: 30 },
  noPacientes: { marginTop: 30, textAlign: 'center', fontSize: 24, fontWeight: '600' },
});