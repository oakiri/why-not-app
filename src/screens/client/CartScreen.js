import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Image, Alert } from 'react-native';
import useCartStore from '../../store/cartStore';
import StyledButton from '../../components/StyledButton';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../api/firebase';

export default function CartScreen({ navigation }) {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // 1. Lógica para manejar la creación del pedido
  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      Alert.alert("Error", "Tu carrito está vacío.");
      return;
    }

    const user = auth.currentUser; // Obtenemos el usuario actual
    if (!user) {
        Alert.alert("Error", "Debes iniciar sesión para realizar un pedido.");
        return;
    }

    try {
      // 2. Creamos un nuevo documento en la colección 'orders'
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        userName: user.displayName || user.email, // Usamos el nombre o el email
        items: items,
        total: total,
        status: 'nuevo', // Estado inicial del pedido
        createdAt: serverTimestamp(), // Fecha y hora del servidor
      });

      // 3. Mostramos una alerta de éxito y limpiamos el carrito
      Alert.alert(
        "¡Pedido Realizado!",
        "Tu pedido ha sido enviado a la cocina. Puedes ver su estado en tu historial.",
        [{ text: "OK", onPress: () => {
            clearCart();
            navigation.navigate('MenuTab'); // Volvemos al menú
        }}]
      );

    } catch (error) {
      console.error("Error al realizar el pedido: ", error);
      Alert.alert("Error", "No se pudo realizar el pedido. Inténtalo de nuevo.");
    }
  };

  const renderCartItem = ({ item }) => (
    // ... esta función no cambia ...
    <View style={styles.itemContainer}>
        <Image source={{ uri: item.imageUrl || 'https://via.placeholder.com/70' }} style={styles.itemImage} />
        <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemQuantity}>Cantidad: {item.quantity}</Text>
        </View>
        <Text style={styles.itemPrice}>{(item.price * item.quantity).toFixed(2)} €</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.headerTitle}>Mi Pedido</Text>
      {items.length === 0 ? (
        <View style={styles.centered}>
          <Text>Tu carrito está vacío.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
          />
          <View style={styles.summaryContainer}>
            <Text style={styles.totalText}>Total: {total.toFixed(2)} €</Text>
            {/* 4. Conectamos la función al botón */}
            <StyledButton title="Realizar Pedido" onPress={handlePlaceOrder} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

// Los estilos no cambian
const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fff' },
    headerTitle: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, fontFamily: 'Anton-Regular' },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    listContainer: { paddingHorizontal: 10 },
    itemContainer: { flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
    itemImage: { width: 70, height: 70, borderRadius: 8, marginRight: 15 },
    itemDetails: { flex: 1 },
    itemName: { fontSize: 16, fontWeight: 'bold' },
    itemQuantity: { fontSize: 14, color: '#666' },
    itemPrice: { fontSize: 16, fontWeight: 'bold' },
    summaryContainer: { padding: 20, borderTopWidth: 1, borderTopColor: '#eee' },
    totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'right', marginBottom: 10 },
});