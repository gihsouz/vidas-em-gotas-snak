import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Barra vermelha do topo: botão voltar (quando existe) e título da tela
export default function Topo({ titulo, onVoltar }) {
  return (
    <View style={estilo.barra}>
      {onVoltar ? (
        <TouchableOpacity
          style={estilo.voltar}
          onPress={onVoltar}
          accessibilityLabel="Voltar">
          {/* A seta é um quadrado com duas bordas, girado 45 graus */}
          <View style={estilo.seta} />
        </TouchableOpacity>
      ) : null}
      <Text style={estilo.titulo}>{titulo}</Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  barra: {
    height: 56,
    backgroundColor: '#D62839',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    elevation: 4,
  },
  voltar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  seta: {
    width: 12,
    height: 12,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
    marginLeft: 4,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
