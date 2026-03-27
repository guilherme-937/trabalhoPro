import { Link } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { produtos, useCart } from '../../context/CartContext';

export default function Home() {
  const { total, cart } = useCart(); // Usando o contexto

  return (
    <View style={styles.container}>
      {/* Exibir total atualizado */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Itens no carrinho: {cart.length}</Text>
        <Text style={styles.headerTotal}>Total: R$ {total.toFixed(2)}</Text>
      </View>

      {/* Listar produtos */}
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // Navegar para detalhe
          <Link href={`/produto/${item.id}`} asChild>
            <TouchableOpacity style={styles.card}>
              <Text style={styles.cardTitle}>{item.nome}</Text> 
              <Text style={styles.cardPrice}>R$ {item.preco.toFixed(2)}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f0f0f5' },
  header: { padding: 16, backgroundColor: '#fff', borderRadius: 8, marginBottom: 16, elevation: 2 },
  headerText: { fontSize: 16 },
  headerTotal: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 4 },
  card: { padding: 16, backgroundColor: '#fff', borderRadius: 8, marginBottom: 12, elevation: 1 },
  cardTitle: { fontSize: 18, fontWeight: '500' },
  cardPrice: { fontSize: 16, color: '#2e8b57', marginTop: 4 },
});