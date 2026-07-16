import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function App() {
  const [figura, setFigura] = useState('cuadrado');
  const [dato, setDato] = useState('5');
  const [area, setArea] = useState(0);

  const calcularArea = () => {
    const valor = parseFloat(dato);
    if (isNaN(valor) || valor <= 0) {
      setArea(0);
      return;
    }
    if (figura === 'circulo') {
      setArea(Math.PI * valor * valor);
    } else {
      setArea(valor * valor);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Area de Figuras</Text>

      <View style={styles.radioGroup}>
        <TouchableOpacity style={styles.radioOption} onPress={() => setFigura('circulo')}>
          <View style={styles.radio}>
            {figura === 'circulo' && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioText}>Círculo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.radioOption} onPress={() => setFigura('cuadrado')}>
          <View style={styles.radio}>
            {figura === 'cuadrado' && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioText}>Cuadrado</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>
          {figura === 'circulo' ? 'Dato (Radio):' : 'Dato (Lado):'}
        </Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={dato}
            onChangeText={setDato}
          />
          <Text style={styles.unidad}>U</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.boton} onPress={calcularArea}>
        <Text style={styles.textoBoton}>CALCULAR</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>Area: {Math.floor(area)}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff0f5', paddingHorizontal: 20, paddingTop: 60 },
  titulo: { fontSize: 32, fontWeight: '600', textAlign: 'center', marginBottom: 40, color: '#d45a7a' },
  radioGroup: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 40 },
  radioOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffe4ed', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 50, borderWidth: 1, borderColor: '#f5b0c0' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#d45a7a', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#d45a7a' },
  radioText: { fontSize: 18, color: '#d45a7a', fontWeight: '500' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, borderBottomWidth: 1, borderBottomColor: '#f5b0c0', paddingBottom: 8 },
  label: { fontSize: 18, marginRight: 10, color: '#d45a7a', fontWeight: '500' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  input: { fontSize: 18, textAlign: 'center', padding: 0, width: 50, color: '#d45a7a', fontWeight: '500' },
  unidad: { fontSize: 18, marginLeft: 2, color: '#d45a7a', fontWeight: '500' },
  boton: { backgroundColor: '#d45a7a', paddingVertical: 14, borderRadius: 50, alignItems: 'center', marginBottom: 30 },
  textoBoton: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultado: { fontSize: 28, fontWeight: '600', textAlign: 'center', color: '#d45a7a', backgroundColor: '#ffe4ed', paddingVertical: 15, borderRadius: 50 },
});