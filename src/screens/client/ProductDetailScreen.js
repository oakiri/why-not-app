import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, SafeAreaView, TouchableOpacity, Alert, Platform, StatusBar } from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../api/firebase';
import StyledButton from '../../components/StyledButton';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import useCartStore from '../../store/cartStore';

export default function ProductDetailScreen({ route, navigation }) {
  const { itemId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  
  const addItemToCart = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, 'menuItems', itemId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No se encontró el producto.");
          Alert.alert("Error", "Producto no encontrado.");
        }
      } catch (error) {
        console.error("Error al cargar el producto: ", error);
        Alert.alert("Error", "No se pudo cargar la información del producto.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [itemId]);

  const handleAddToCart = () => {
    const productToAdd = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      imageUrl: product.imageUrl, 
    };
    
    addItemToCart(productToAdd);
    
    Alert.alert(
      '¡Añadido!',
      `${quantity} x ${product.name} se ha añadido a tu pedido.`,
      [
        { text: 'Seguir comprando', onPress: () => navigation.goBack() },
        { text: 'Ver pedido', onPress: () => navigation.navigate('CartTab') }
      ]
    );
  };
  
  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  if (loading) {
    return <View style={styles.centered}><Text>Cargando producto...</Text></View>;
  }

  if (!product) {
    return <View style={styles.centered}><Text>El producto no existe.</Text></View>;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={28} color="#000" />
        </TouchableOpacity>
        
        <Image source={{ uri: product.imageUrl || 'https://via.placeholder.com/300' }} style={styles.image} />
        
        <View style={styles.detailsContainer}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{product.price.toFixed(2)} €</Text>
            <Text style={styles.description}>{product.description}</Text>
        </View>

        <View style={styles.customizationContainer}>
            <Text style={styles.sectionTitle}>Cantidad</Text>
            <View style={styles.quantityControl}>
                <TouchableOpacity onPress={decrementQuantity} style={styles.quantityButton}>
                    <MaterialCommunityIcons name="minus" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity onPress={incrementQuantity} style={styles.quantityButton}>
                    <MaterialCommunityIcons name="plus" size={24} color="#000" />
                </TouchableOpacity>
            </View>
        </View>
        
        <View style={styles.buttonContainer}>
          <StyledButton title={`Añadir ${quantity} al pedido`} onPress={handleAddToCart} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 },
  scrollContainer: { paddingBottom: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backButton: { position: 'absolute', top: 15, left: 15, zIndex: 1, backgroundColor: 'rgba(255,255,255,0.7)', padding: 5, borderRadius: 20 },
  image: { width: '100%', height: 300 },
  detailsContainer: { padding: 20 },
  name: { fontSize: 28, fontWeight: 'bold', fontFamily: 'Anton-Regular', marginBottom: 10 },
  price: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  description: { fontSize: 16, color: '#666', lineHeight: 22 },
  customizationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: 'bold' 
  },
  quantityControl: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  quantityButton: { 
    padding: 10, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 8 
  },
  quantityText: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginHorizontal: 20 
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
});