import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const resetar = () => setContador(0);

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Meu App de Contador</Text>
      
      <Text style={estilos.valorContador}>{contador}</Text>
      
      <View style={estilos.linhaBotoes}>
        <TouchableOpacity style={estilos.botao} onPress={incrementar}>
          <Text style={estilos.textoBotao}>+1</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={estilos.botao} onPress={decrementar}>
          <Text style={estilos.textoBotao}>-1</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[estilos.botao, estilos.botaoReset]} onPress={resetar}>
          <Text style={estilos.textoBotao}>Reset</Text>
        </TouchableOpacity>
      </View>

      {/* NOVO: Link para a tela Sobre */}
      <Link href="/sobre" asChild>
        <TouchableOpacity style={estilos.botaoSobre}>
          <Text style={estilos.textoBotao}>ℹ️ Sobre o App</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // Gradiente visual com degrade de fundo
    backgroundColor: '#f0f4f8',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 20,
    letterSpacing: 1,
  },
  valorContador: {
    fontSize: 88,
    fontWeight: 'bold',
    color: '#16213e',
    marginBottom: 30,
    // Sombra no texto
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 40,
  },
  botao: {
    backgroundColor: '#0f3460',
    paddingHorizontal: 25,
    paddingVertical: 14,
    borderRadius: 30,
    minWidth: 90,
    alignItems: 'center',
    // Sombra no botão
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5, // Sombra no Android
  },
  botaoReset: {
    backgroundColor: '#e94560',
  },
  botaoSobre: {
    backgroundColor: '#533483',
    paddingHorizontal: 25,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

