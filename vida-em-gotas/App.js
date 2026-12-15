import { useState, useEffect } from 'react';
import { View, StatusBar, BackHandler, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import Topo from './components/Topo';
import BarraAbas from './components/BarraAbas';
import Home from './telas/Home';
import ComoDoar from './telas/ComoDoar';
import Tipos from './telas/Tipos';
import TipoDetalhe from './telas/TipoDetalhe';
import Locais from './telas/Locais';
import Cadastro from './telas/Cadastro';
import Sobre from './telas/Sobre';

// Título mostrado no topo de cada tela
const titulos = {
  ComoDoar: 'Como doar',
  Tipos: 'Tipos sanguíneos',
  TipoDetalhe: 'Tipo sanguíneo',
  Locais: 'Hemocentros',
  Cadastro: 'Cadastro',
  Sobre: 'Sobre o app',
};

export default function App() {
  // tela: qual tela está aparecendo agora
  const [tela, setTela] = useState('Home');
  // tipoId: tipo sanguíneo escolhido na lista (usado no detalhe)
  const [tipoId, setTipoId] = useState(null);
  // usuario: dados do cadastro simulado (fica só na memória do app)
  const [usuario, setUsuario] = useState(null);

  // As telas chamam navegar('Locais') ou navegar('TipoDetalhe', 'A+')
  function navegar(destino, id) {
    if (id) {
      setTipoId(id);
    }
    setTela(destino);
  }

  // Voltar: do detalhe volta para a lista de tipos; das outras telas volta para a Home
  function voltar() {
    setTela(tela === 'TipoDetalhe' ? 'Tipos' : 'Home');
  }

  // Botão voltar do Android (faz a mesma coisa; na Home, o Android fecha o app)
  useEffect(() => {
    const ouvinte = BackHandler.addEventListener('hardwareBackPress', () => {
      if (tela === 'Home') {
        return false;
      }
      setTela(tela === 'TipoDetalhe' ? 'Tipos' : 'Home');
      return true;
    });
    return () => ouvinte.remove();
  }, [tela]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilo.tela} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#D62839" />
        {/* Na Home não há barra de topo: o destaque vermelho já mostra o nome do app */}
        {tela !== 'Home' && <Topo titulo={titulos[tela]} onVoltar={voltar} />}

        <View style={estilo.conteudo}>
          {tela === 'Home' && <Home navegar={navegar} usuario={usuario} />}
          {tela === 'ComoDoar' && <ComoDoar />}
          {tela === 'Tipos' && <Tipos navegar={navegar} />}
          {tela === 'TipoDetalhe' && <TipoDetalhe id={tipoId} />}
          {tela === 'Locais' && <Locais />}
          {tela === 'Cadastro' && (
            <Cadastro usuario={usuario} onSalvar={setUsuario} navegar={navegar} />
          )}
          {tela === 'Sobre' && <Sobre />}
        </View>

        <BarraAbas telaAtual={tela} onSelecionar={navegar} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const estilo = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#D62839',
  },
  conteudo: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
});