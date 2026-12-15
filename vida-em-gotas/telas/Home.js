import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

import Cabecalho from '../components/Cabecalho';
import Card from '../components/Card';
import Botao from '../components/Botao';
import passos from '../data/passos.json';

export default function Home({ navegar, usuario }) {
  // primeiro nome de quem se cadastrou (null se ainda não houver cadastro)
  const primeiroNome = usuario ? usuario.nome.trim().split(' ')[0] : null;
  const sabeOTipo = usuario && usuario.tipo !== 'Não sei';

  return (
    <ScrollView style={estilo.tela}>
      <View style={estilo.topo}>
        <Image style={estilo.logo} source={require('../assets/icon.png')} />
        <Text style={estilo.titulo}>Vida em Gotas</Text>
        <Text style={estilo.slogan}>Uma conexão que pode salvar vidas.</Text>
      </View>

      {usuario ? (
        <Card
          subtitulo="BEM-VINDO(A)"
          titulo={'Olá, ' + primeiroNome + '!'}
          texto={
            sabeOTipo
              ? 'Seu tipo sanguíneo é ' + usuario.tipo + '. Toque para ver a compatibilidade.'
              : 'Obrigado por fazer parte do Vida em Gotas.'
          }
          onPress={sabeOTipo ? () => navegar('TipoDetalhe', usuario.tipo) : undefined}
        />
      ) : null}

      <Cabecalho
        titulo="Como você pode ajudar?"
        texto="Siga os passos abaixo para dar o primeiro passo."
      />

      {/* Os cartões vêm do arquivo passos.json */}
      {passos.map((passo) => (
        <Card
          key={passo.id}
          subtitulo={passo.rotulo}
          titulo={passo.titulo}
          texto={passo.texto}
          onPress={() => navegar(passo.destino)}
        />
      ))}

      <Botao
        titulo="Sobre o aplicativo"
        tipo="contorno"
        onPress={() => navegar('Sobre')}
      />

      <Text style={estilo.aviso}>
        O aplicativo tem finalidade informativa. Ele não determina se você pode doar: essa
        avaliação é feita pelos profissionais do hemocentro.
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
    backgroundColor: '#D62839',
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 36,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: 8,
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
  },
  slogan: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 4,
    textAlign: 'center',
  },
  aviso: {
    fontSize: 13,
    color: '#667085',
    textAlign: 'center',
    margin: 20,
    lineHeight: 20,
  },
});
