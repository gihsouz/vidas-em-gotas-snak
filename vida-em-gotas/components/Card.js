import { Text, TouchableOpacity, StyleSheet } from 'react-native';

// Cartão reutilizável. Se receber onPress, funciona como botão.
export default function Card({ subtitulo, titulo, texto, onPress }) {
  return (
    <TouchableOpacity
      style={estilo.card}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}>
      {subtitulo ? <Text style={estilo.subtitulo}>{subtitulo}</Text> : null}
      <Text style={estilo.titulo}>{titulo}</Text>
      {texto ? <Text style={estilo.texto}>{texto}</Text> : null}
    </TouchableOpacity>
  );
}

const estilo = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderLeftWidth: 5,
    borderLeftColor: '#D62839',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  subtitulo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#D62839',
    marginBottom: 4,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172B4D',
  },
  texto: {
    fontSize: 14,
    color: '#667085',
    marginTop: 4,
    lineHeight: 21,
  },
});
