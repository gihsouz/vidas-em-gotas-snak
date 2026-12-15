import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

import Card from '../components/Card';

const integrantes = [
  'Ester Fidelis Macedo',
  'Gabriel Patricio Rocha',
  'Giovanna Baltieri de Souza',
  'Gustavo Alves Rodrigues',
  'Rafael Oliveira Rodrigues',
];

export default function Sobre() {
  return (
    <ScrollView style={estilo.tela}>
      <View style={estilo.topo}>
        <Image style={estilo.logo} source={require('../assets/icon.png')} />
        <Text style={estilo.nome}>Vida em Gotas</Text>
        <Text style={estilo.versao}>Versão 1.0.0</Text>
      </View>

      <Card
        subtitulo="OBJETIVO"
        titulo="Informação que aproxima"
        texto="Aproximar pessoas interessadas em doar sangue de informações confiáveis e dos hemocentros de referência."
      />

      <Card
        subtitulo="PÚBLICO-ALVO"
        titulo="Quem quer doar"
        texto="Pessoas que desejam conhecer o processo de doação, tirar dúvidas e encontrar onde doar."
      />

      <Card
        subtitulo="INTEGRANTES"
        titulo="Turma DDM I - 2A"
        texto={integrantes.join('\n')}
      />

      <Card
        subtitulo="TECNOLOGIAS"
        titulo="Feito com"
        texto={'React Native e Expo\nJavaScript e dados em JSON'}
      />

      <Text style={estilo.aviso}>
        Aviso de saúde: o aplicativo é informativo e educativo. Ele não substitui a avaliação
        de profissionais de saúde. Procure sempre um serviço de hemoterapia autorizado.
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
  logo: {
    width: 96,
    height: 96,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#D62839',
  },
  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172B4D',
    marginTop: 10,
  },
  versao: {
    fontSize: 14,
    color: '#667085',
  },
  aviso: {
    fontSize: 13,
    color: '#667085',
    textAlign: 'center',
    margin: 20,
    lineHeight: 20,
  },
});
