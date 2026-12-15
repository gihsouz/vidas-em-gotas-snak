import { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

import Cabecalho from '../components/Cabecalho';
import Campo from '../components/Campo';
import Card from '../components/Card';
import Botao from '../components/Botao';
import tipos from '../data/tiposSanguineos.json';

export default function Cadastro({ usuario, onSalvar, navegar }) {
  // um useState para cada campo do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [tipo, setTipo] = useState('');
  const [aceito, setAceito] = useState(false);

  // erros: objeto com a mensagem de cada campo inválido
  const [erros, setErros] = useState({});

  function validar() {
    const novosErros = {};

    if (nome.trim() === '') {
      novosErros.nome = 'Informe seu nome.';
    } else if (nome.trim().length < 3) {
      novosErros.nome = 'O nome precisa ter pelo menos 3 letras.';
    }

    if (email.trim() === '') {
      novosErros.email = 'Informe seu e-mail.';
    } else if (!email.includes('@') || !email.includes('.')) {
      novosErros.email = 'Digite um e-mail válido, como nome@exemplo.com.';
    }

    if (idade === '') {
      novosErros.idade = 'Informe sua idade.';
    } else if (isNaN(Number(idade))) {
      novosErros.idade = 'Digite apenas números.';
    } else if (Number(idade) < 16 || Number(idade) > 69) {
      novosErros.idade = 'Digite uma idade entre 16 e 69 anos.';
    }

    if (tipo === '') {
      novosErros.tipo = 'Escolha seu tipo sanguíneo.';
    }

    if (!aceito) {
      novosErros.aceito = 'É preciso concordar para continuar.';
    }

    return novosErros;
  }

  function enviar() {
    const novosErros = validar();
    setErros(novosErros);

    // se não houver nenhum erro, guarda o cadastro no App.js (simulado)
    if (Object.keys(novosErros).length === 0) {
      onSalvar({ nome: nome.trim(), email: email.trim(), idade: idade, tipo: tipo });
    }
  }

  function novoCadastro() {
    setNome('');
    setEmail('');
    setIdade('');
    setTipo('');
    setAceito(false);
    setErros({});
    onSalvar(null);
  }

  // Tela de sucesso
  if (usuario) {
    return (
      <ScrollView style={estilo.tela}>
        <Cabecalho titulo="Cadastro realizado!" texto={'Obrigado por participar, ' + usuario.nome + '.'} />
        <Card subtitulo="SEUS DADOS" titulo={usuario.nome} texto={usuario.email + '\n' + usuario.idade + ' anos\nTipo sanguíneo: ' + usuario.tipo} />
        <Text style={estilo.aviso}>
          Cadastro simulado: os dados ficam só na memória do aplicativo e não são enviados a
          nenhum servidor.
        </Text>
        <Botao titulo="Ir para o início" onPress={() => navegar('Home')} />
        <Botao titulo="Fazer novo cadastro" tipo="contorno" onPress={novoCadastro} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={estilo.tela} keyboardShouldPersistTaps="handled">
      <Cabecalho titulo="Cadastro" texto="Preencha os dados para fazer parte da comunidade." />

      <Campo
        rotulo="Nome completo"
        value={nome}
        onChangeText={setNome}
        placeholder="Digite seu nome"
        maxLength={80}
        erro={erros.nome}
      />

      <Campo
        rotulo="E-mail"
        value={email}
        onChangeText={setEmail}
        placeholder="seuemail@exemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        maxLength={80}
        erro={erros.email}
      />

      <Campo
        rotulo="Idade"
        value={idade}
        onChangeText={setIdade}
        placeholder="Ex.: 25"
        keyboardType="number-pad"
        maxLength={3}
        erro={erros.idade}
      />

      <Text style={estilo.rotulo}>Tipo sanguíneo</Text>
      <View style={estilo.opcoes}>
        {/* uma opção para cada tipo do JSON, mais "Não sei" */}
        {[...tipos.map((t) => t.id), 'Não sei'].map((opcao) => (
          <TouchableOpacity
            key={opcao}
            style={[estilo.opcao, tipo === opcao && estilo.opcaoAtiva]}
            onPress={() => setTipo(opcao)}>
            <Text style={[estilo.textoOpcao, tipo === opcao && estilo.textoOpcaoAtivo]}>
              {opcao}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {erros.tipo ? <Text style={estilo.erro}>{erros.tipo}</Text> : null}

      <View style={estilo.linhaAceite}>
        <Switch
          value={aceito}
          onValueChange={setAceito}
          trackColor={{ true: '#D62839' }}
        />
        <Text style={estilo.textoAceite}>
          Concordo em informar meus dados de forma simulada neste aplicativo.
        </Text>
      </View>
      {erros.aceito ? <Text style={estilo.erro}>{erros.aceito}</Text> : null}

      <Botao titulo="Criar cadastro" onPress={enviar} />

      <Text style={estilo.aviso}>
        O cadastro não confirma se você pode doar sangue. Essa avaliação é feita pelos
        profissionais do hemocentro.
      </Text>
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  rotulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#172B4D',
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 6,
  },
  opcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 12,
  },
  opcao: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D62839',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    margin: 4,
  },
  opcaoAtiva: {
    backgroundColor: '#D62839',
  },
  textoOpcao: {
    color: '#D62839',
    fontWeight: 'bold',
    fontSize: 15,
  },
  textoOpcaoAtivo: {
    color: '#FFFFFF',
  },
  linhaAceite: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 20,
  },
  textoAceite: {
    flex: 1,
    fontSize: 14,
    color: '#172B4D',
    marginLeft: 8,
    lineHeight: 20,
  },
  erro: {
    color: '#D62839',
    fontSize: 13,
    marginHorizontal: 16,
    marginTop: 4,
  },
  aviso: {
    fontSize: 13,
    color: '#667085',
    textAlign: 'center',
    margin: 20,
    lineHeight: 20,
  },
});
