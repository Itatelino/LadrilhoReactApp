import React, { useState } from 'react';
import { Alert, Button, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const assetImages = [
  require('@/assets/images/lad001.png'),
  require('@/assets/images/lad002.png'),
  require('@/assets/images/lad003.png'),
  require('@/assets/images/lad004.png'),
  require('@/assets/images/lad005.png'),
  require('@/assets/images/lad006.png'),
  require('@/assets/images/lad007.png'),
  require('@/assets/images/lad008.png'),
  require('@/assets/images/lad009.png'),
  require('@/assets/images/lad010.png'),
];

export default function HomeScreen() {
  const [selectedAsset, setSelectedAsset] = useState<number>(0);
  const [width, setWidth] = useState<string>('30');
  const [height, setHeight] = useState<string>('30');

  const handleOrder = async () => {
    const pedido = {
      imagem: selectedAsset + 1,
      largura: width,
      altura: height,
      // Adicione outros campos se necessário
    };

    try {
      const response = await fetch('https://sua-api-da-loja.com/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pedido),
      });

      if (response.ok) {
        Alert.alert('Pedido enviado!', 'Seu pedido foi enviado com sucesso!');
      } else {
        Alert.alert('Erro', 'Não foi possível enviar o pedido.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao enviar o pedido.');
    }
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Escolha uma imagem:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={true} style={styles.horizontalScroll}>
        <View style={styles.imageRow}>
          {assetImages.map((img, idx) => (
            <TouchableOpacity key={idx} onPress={() => setSelectedAsset(idx)}>
              <Image
                source={img}
                style={[
                  styles.assetImage,
                  selectedAsset === idx && styles.selectedImage,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Text style={styles.title}>Defina as dimensões (cm):</Text>
      <View style={styles.dimensionRow}>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={width}
          onChangeText={setWidth}
          placeholder="Largura"
        />
        <Text style={{ marginHorizontal: 8 }}>x</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
          placeholder="Altura"
        />
      </View>

      <Button title="Enviar pedido" onPress={handleOrder} />

      <Text style={styles.title}>Pré-visualização:</Text>
      <View style={styles.preview}>
        <Image
          source={assetImages[selectedAsset]}
          style={{
            width: Number(width) * 5,
            height: Number(height) * 5,
            resizeMode: 'contain',
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 16,
    textAlign: 'center',
  },
  horizontalScroll: {
    marginVertical: 8,
  },
  imageRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetImage: {
    width: 60,
    height: 60,
    marginHorizontal: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedImage: {
    borderColor: '#007AFF',
  },
  dimensionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    width: 80,
    textAlign: 'center',
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  preview: {
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 16,
    backgroundColor: '#fafafa',
  },
});