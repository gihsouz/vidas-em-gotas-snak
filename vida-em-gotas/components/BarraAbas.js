import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// As 5 abas da parte de baixo
const abas = [
  { nome: 'Home', rotulo: 'Início', icone: '🏠' },
  { nome: 'ComoDoar', rotulo: 'Como doar', icone: '🩸' },
  { nome: 'Tipos', rotulo: 'Tipos', icone: '🔬' },
  { nome: 'Locais', rotulo: 'Locais', icone: '📍' },
  { nome: 'Cadastro', rotulo: 'Cadastro', icone: '📝' },
];

export default function BarraAbas({ telaAtual, onSelecionar }) {
  // margem de baixo para não ficar atrás dos botões do Android
  const insets = useSafeAreaInsets();

  // TipoDetalhe faz parte da aba Tipos
  const abaAtiva = telaAtual === 'TipoDetalhe' ? 'Tipos' : telaAtual;

  return (
    <View style={[estilo.barra, { paddingBottom: insets.bottom }]}>
      {abas.map((aba) => {
        const ativa = aba.nome === abaAtiva;
        return (
          <TouchableOpacity
            key={aba.nome}
            style={[estilo.aba, ativa && estilo.abaAtiva]}
            onPress={() => onSelecionar(aba.nome)}>
            <Text style={[estilo.icone, { opacity: ativa ? 1 : 0.5 }]}>{aba.icone}</Text>
            <Text style={[estilo.rotulo, ativa && estilo.rotuloAtivo]}>{aba.rotulo}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const estilo = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4E7EC',
    elevation: 8,
  },
  aba: {
    flex: 1,
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 3,
    borderTopColor: '#FFFFFF',
  },
  abaAtiva: {
    borderTopColor: '#D62839',
    backgroundColor: '#FFF5F5',
  },
  icone: {
    fontSize: 20,
  },
  rotulo: {
    fontSize: 11,
    color: '#667085',
    marginTop: 2,
  },
  rotuloAtivo: {
    color: '#D62839',
    fontWeight: 'bold',
  },
});
