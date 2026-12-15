import { View, Text, ScrollView, StyleSheet } from 'react-native';

import tipos from '../data/tiposSanguineos.json';

export default function TipoDetalhe({ id }) {
  // id enviado pela tela Tipos (o App.js guarda o tipo escolhido)

  // find(): procura o tipo escolhido no JSON 
  const tipo = tipos.find((t) => t.id === id);

  // filter(): tipos que podem receber o sangue deste tipo
  const podeDoarPara = tipos.filter((t) => t.receberDe.includes(tipo.id));

  return (
    <ScrollView style={estilo.tela}>
      <View style={estilo.topo}>
        <Text style={estilo.rotulo}>{tipo.rotulo}</Text>
        <Text style={estilo.nome}>{tipo.nome}</Text>
      </View>

      <Text style={estilo.detalhe}>{tipo.detalhe}</Text>

      <Text style={estilo.subtitulo}>Pode receber de</Text>
      <View style={estilo.linha}>
      //transforma em um novo valor
        {tipo.receberDe.map((outro) => (
          <Text key={outro} style={estilo.etiqueta}>{outro}</Text>
        ))}
      </View>

      <Text style={estilo.subtitulo}>Pode doar para</Text>
      <View style={estilo.linha}>
        {podeDoarPara.map((outro) => (
          <Text key={outro.id} style={estilo.etiqueta}>{outro.id}</Text>
        ))}
      </View>

      <Text style={estilo.aviso}>
        Referência simplificada de compatibilidade. Quem decide qual sangue cada paciente
        pode receber é a equipe de hemoterapia.
      </Text>
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  topo: {
    alignItems: 'center',
    padding: 24,
  },
  rotulo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#D62839',
    width: 120,
    height: 120,
    lineHeight: 120,
    textAlign: 'center',
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#FFD6DA',
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#172B4D',
    marginTop: 12,
  },
  detalhe: {
    fontSize: 16,
    color: '#172B4D',
    lineHeight: 24,
    marginHorizontal: 16,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172B4D',
    marginHorizontal: 16,
    marginTop: 24,
  },
  linha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 12,
    marginTop: 8,
  },
  etiqueta: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D62839',
    color: '#D62839',
    fontWeight: 'bold',
    fontSize: 16,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    margin: 4,
    overflow: 'hidden',
  },
  aviso: {
    fontSize: 13,
    color: '#667085',
    textAlign: 'center',
    margin: 20,
    lineHeight: 20,
  },
});
