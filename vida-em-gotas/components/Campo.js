import { View, Text, TextInput, StyleSheet } from 'react-native';

// Campo de texto com rótulo e mensagem de erro.
// As demais props (value, onChangeText, keyboardType...) vão direto para o TextInput.
export default function Campo({ rotulo, erro, ...props }) {
  return (
    <View style={estilo.grupo}>
      <Text style={estilo.rotulo}>{rotulo}</Text>
      <TextInput style={[estilo.entrada, erro && estilo.entradaErro]} {...props} />
      {erro ? <Text style={estilo.erro}>{erro}</Text> : null}
    </View>
  );
}

const estilo = StyleSheet.create({
  grupo: {
    marginHorizontal: 16,
    marginTop: 14,
  },
  rotulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#172B4D',
    marginBottom: 6,
  },
  entrada: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9CED6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#172B4D',
  },
  entradaErro: {
    borderColor: '#D62839',
  },
  erro: {
    color: '#D62839',
    fontSize: 13,
    marginTop: 4,
  },
});
