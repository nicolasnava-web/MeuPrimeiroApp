import { router } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Sobre() {
  return (
    <View style={estilos.container}>
      {/* NOVO: Imagem no topo */}
      <Image 
        source={require('../../assets/images/icon.png')}
        style={estilos.logo}
      />

      <Text style={estilos.titulo}>📱 Sobre este App</Text>
      
      <View style={estilos.card}>
        <Text style={estilos.texto}>
          Este aplicativo foi criado como parte do aprendizado de React Native com Expo.
        </Text>
        
        <Text style={estilos.subtitulo}>🚀 Tecnologias utilizadas:</Text>
        <Text style={estilos.listaItem}>• React Native</Text>
        <Text style={estilos.listaItem}>• Expo</Text>
        <Text style={estilos.listaItem}>• TypeScript</Text>
        <Text style={estilos.listaItem}>• Expo Router</Text>
        
        <Text style={[estilos.texto, { marginTop: 20 }]}>
          Desenvolvido por: Nicolas Adriano
        </Text>
      </View>
      
      <TouchableOpacity 
        style={estilos.botao}
        onPress={() => router.back()}
      >
        <Text style={estilos.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  // NOVO: Estilo da imagem
  logo: {
    width: 80,
    height: 80,
    marginBottom: 20,
    borderRadius: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
    marginTop: 15,
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  listaItem: {
    fontSize: 14,
    color: '#777',
    marginLeft: 10,
    marginBottom: 5,
  },
  botao: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 30,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});