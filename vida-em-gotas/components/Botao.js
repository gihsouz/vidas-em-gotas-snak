import { Text, Pressable, StyleSheet } from 'react-native';

// Botão reutilizável (usa Pressable). tipo="contorno" deixa o botão sem fundo.
export default function Botao({ titulo, onPress, tipo }) {
  const contorno = tipo === 'contorno';
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        estilo.botao,
        contorno && estilo.botaoContorno,
        pressed && { opacity: 0.7 },
      ]}>
      <Text style={[estilo.texto, contorno && estilo.textoContorno]}>{titulo}</Text>
    </Pressable>
  );
}

const estilo = StyleSheet.create({
  botao: {
    backgroundColor: '#D62839',
    borderWidth: 2,
    borderColor: '#D62839',
    borderRadius: 12,
    paddingVertical: 15,
    marginHorizontal: 16,
    marginTop: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  botaoContorno: {
    backgroundColor: '#FFFFFF',
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textoContorno: {
    color: '#D62839',
  },
});
