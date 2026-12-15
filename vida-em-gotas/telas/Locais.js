import { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';

import Cabecalho from '../components/Cabecalho';
import Card from '../components/Card';
import hemocentros from '../data/hemocentros.json';

// Tira acentos e deixa minúsculo para a busca achar "sao paulo" e "São Paulo"
function limpar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export default function Locais() {
  // texto digitado na busca
  const [busca, setBusca] = useState('');

  // filter(): procura o texto no nome, na cidade ou no estado
  const resultados = hemocentros.filter((h) =>
    limpar(h.nome + ' ' + h.cidade + ' ' + h.estado).includes(limpar(busca.trim()))
  );

  return (
    <View style={estilo.tela}>
      <FlatList
        data={resultados}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Cabecalho
              titulo="Hemocentros"
              texto="Pesquise pelo nome, cidade ou estado."
            />
            <TextInput
              style={estilo.busca}
              value={busca}
              onChangeText={setBusca}
              placeholder="Ex.: Campinas"
              maxLength={50}
              autoCorrect={false}
            />
            <Text style={estilo.contagem}>
              {resultados.length === 1
                ? '1 hemocentro encontrado'
                : resultados.length + ' hemocentros encontrados'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={estilo.vazio}>Nenhum hemocentro encontrado. Tente outra busca.</Text>
        }
        ListFooterComponent={
          <Text style={estilo.aviso}>
            A lista reúne algumas instituições de referência. Confirme horários e agendamento
            diretamente com o hemocentro.
          </Text>
        }
        renderItem={({ item }) => (
          <Card
            subtitulo={item.cidade + ' - ' + item.estado}
            titulo={item.nome}
            texto={item.resumo}
          />
        )}
      />
    </View>
  );
}

const estilo = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  busca: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9CED6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginHorizontal: 16,
    marginTop: 16,
  },
  contagem: {
    fontSize: 14,
    color: '#667085',
    marginHorizontal: 16,
    marginTop: 12,
  },
  vazio: {
    fontSize: 16,
    color: '#D62839',
    textAlign: 'center',
    margin: 24,
  },
  aviso: {
    fontSize: 13,
    color: '#667085',
    textAlign: 'center',
    margin: 20,
    lineHeight: 20,
  },
});
