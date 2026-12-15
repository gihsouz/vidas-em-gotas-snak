import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

import Cabecalho from '../components/Cabecalho';
import Card from '../components/Card';
import etapas from '../data/etapas.json';

const grupos = [
  { id: 'antes', rotulo: 'Antes' },
  { id: 'durante', rotulo: 'Durante' },
  { id: 'depois', rotulo: 'Depois' },
];

export default function ComoDoar() {
  // grupo escolhido nos botões (muda a lista na tela)
  const [grupo, setGrupo] = useState('antes');

  // filter(): só as etapas do grupo escolhido
  const etapasDoGrupo = etapas.filter((e) => e.grupo === grupo);

  return (
    <ScrollView style={estilo.tela}>
      <Cabecalho
        titulo="Como doar sangue"
        texto="Escolha o momento da doação para ver as orientações."
      />

      <View style={estilo.abas}>
        {grupos.map((g) => (
          <TouchableOpacity
            key={g.id}
            style={[estilo.aba, grupo === g.id && estilo.abaAtiva]}
            onPress={() => setGrupo(g.id)}>
            <Text style={[estilo.textoAba, grupo === g.id && estilo.textoAbaAtivo]}>
              {g.rotulo}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {etapasDoGrupo.map((etapa, indice) => (
        <Card
          key={etapa.id}
          subtitulo={'ETAPA ' + (indice + 1)}
          titulo={etapa.titulo}
          texto={etapa.texto}
        />
      ))}

      <Text style={estilo.aviso}>
        Confirme as orientações diretamente com o hemocentro. A avaliação para doar é feita
        por profissionais de saúde.
      </Text>
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  abas: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    gap: 8,
  },
  aba: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D62839',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  abaAtiva: {
    backgroundColor: '#D62839',
  },
  textoAba: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D62839',
  },
  textoAbaAtivo: {
    color: '#FFFFFF',
  },
  aviso: {
    fontSize: 13,
    color: '#667085',
    textAlign: 'center',
    margin: 20,
    lineHeight: 20,
  },
});
