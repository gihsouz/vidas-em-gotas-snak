import { View, FlatList, StyleSheet } from 'react-native';

import Cabecalho from '../components/Cabecalho';
import Card from '../components/Card';
import tipos from '../data/tiposSanguineos.json';

export default function Tipos({ navegar }) {
  return (
    <View style={estilo.tela}>
    // lista otimizada
      <FlatList
      //lista dos tipos em JSON
        data={tipos}
        //identificador único
        keyExtractor={(item) => item.id}
        //topo da flatlist
        ListHeaderComponent={
          <Cabecalho
            titulo="Tipos sanguíneos"
            texto="Toque em um tipo para ver com quem ele é compatível."
          />
        }
        ListFooterComponent={<View style={{ height: 24 }} />}
        //desenha JSON
        renderItem={({ item }) => (
          <Card
            subtitulo={'GRUPO ' + item.grupo}
            titulo={item.nome}
            texto={item.resumo}
            onPress={() => navegar('TipoDetalhe', item.id)}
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
});
