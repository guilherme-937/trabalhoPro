import { View, Text, Button, StyleSheet, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef } from 'react';
import { produtos, useCart } from '../../context/CartContext';

export default function ProdutoDetalhe() {
  // 2. useLocalSearchParams: Ler ID da rota dinâmica
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  // 5. useRef: Controlar foco
  // Criamos uma referência para o input de observações
  const inputRef = useRef<TextInput>(null);

  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Produto não encontrado!</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(produto); // Adicionar ao carrinho
    // Foca automaticamente no input de "Observação" após adicionar o item
    inputRef.current?.focus(); 
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.price}>R$ {produto.preco.toFixed(2)}</Text>
        
        <View style={styles.buttonContainer}>
          <Button title="Adicionar ao Carrinho" onPress={handleAddToCart} color="#0066cc" />
        </View>

        <Text style={styles.label}>Observações para o pedido:</Text>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Ex: Teclado padrão ABNT2..."
        />
      </View>

      <Button title="Voltar para a lista" onPress={() => router.back()} color="#666" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f0f0f5', justifyContent: 'center' },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 12, elevation: 3, marginBottom: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  price: { fontSize: 22, color: '#2e8b57', marginBottom: 24, textAlign: 'center' },
  buttonContainer: { marginBottom: 24 },
  label: { fontSize: 14, color: '#333', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, backgroundColor: '#fafafa' }
});