import { View, Text, StyleSheet } from 'react-native';

// Faixa de título que aparece no topo das telas
export default function Cabecalho({ titulo, texto }) {
  return (
    <View style={estilo.caixa}>
      <Text style={estilo.titulo}>{titulo}</Text>
      <View style={estilo.traco} />
      {texto ? <Text style={estilo.texto}>{texto}</Text> : null}
    </View>
  );
}

const estilo = StyleSheet.create({
  caixa: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#172B4D',
  },
  traco: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D62839',
    marginTop: 6,
  },
  texto: {
    fontSize: 15,
    color: '#667085',
    marginTop: 8,
    lineHeight: 22,
  },
});
