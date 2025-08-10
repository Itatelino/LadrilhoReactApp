import { useState } from 'react';
import { Alert, Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const LadrilhoApp = () => {
  // Dados das imagens disponíveis
  const availableImages = [
    { id: 1, name: 'Paisagem Natural', image: require('../assets/images/lad001.png'), price: 50 },
    { id: 2, name: 'Arte Abstrata', image: require('../assets/images/lad002.png'), price: 75 },
    { id: 3, name: 'Retrato Clássico', image: require('../assets/images/lad003.png'), price: 60 },
    { id: 4, name: 'Cidade Moderna', image: require('../assets/images/lad004.png'), price: 45 },
    { id: 5, name: 'Natureza Morta', image: require('../assets/images/lad005.png'), price: 55 },
    { id: 6, name: 'Arte Digital', image: require('../assets/images/lad006.png'), price: 85 },
    { id: 7, name: 'Paisagem', image: require('../assets/images/lad007.png'), price: 50 },
    { id: 8, name: 'Arte ', image: require('../assets/images/lad008.png'), price: 75 },
    { id: 9, name: 'Retrato ', image: require('../assets/images/lad009.png'), price: 60 },
    { id: 10, name: 'Cidade ', image: require('../assets/images/lad010.png'), price: 45 },
  ];

  // Cores disponíveis para molduras
  const frameColors = [
    { id: 1, name: 'Preto', value: '#000000' },
    { id: 2, name: 'Branco', value: '#FFFFFF' },
    { id: 3, name: 'Prata', value: '#C0C0C0' },
    { id: 4, name: 'Dourado', value: '#FFD700' },
    { id: 5, name: 'Madeira Clara', value: '#DEB887' },
    { id: 6, name: 'Madeira Escura', value: '#8B4513' },
    { id: 7, name: 'Preto', value: '#000000' },
    { id: 8, name: 'Branco', value: '#FFFFFF' },
    { id: 9, name: 'Prata', value: '#C0C0C0' },
    { id: 10, name: 'Dourado', value: '#FFD700' },
  ];

  // Tipos de impressão disponíveis
  const printTypes = [
    { id: 1, name: 'Standard', multiplier: 1.0 },
    { id: 2, name: 'Premium', multiplier: 1.5 },
    { id: 3, name: 'Fino Art', multiplier: 2.0 },
  ];

  // Estado do aplicativo
  const [selectedImages, setSelectedImages] = useState([]);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [selectedFrameColor, setSelectedFrameColor] = useState(null);
  const [selectedPrintType, setSelectedPrintType] = useState(printTypes[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImagePreview, setSelectedImagePreview] = useState(null);

  // Selecionar/deselecionar imagem
  const toggleImageSelection = (image) => {
    if (selectedImages.some(img => img.id === image.id)) {
      setSelectedImages(selectedImages.filter(img => img.id !== image.id));
    } else {
      setSelectedImages([...selectedImages, image]);
    }
  };

  // Visualizar imagem em tela cheia
  const previewImage = (image) => {
    setSelectedImagePreview(image);
    setModalVisible(true);
  };

  // Calcular preço total
  const calculateTotal = () => {
    if (!width || !height || selectedImages.length === 0) return 0;
    
    const area = parseFloat(width) * parseFloat(height);
    const basePrice = selectedImages.reduce((sum, img) => sum + img.price, 0);
    const printTypeMultiplier = selectedPrintType.multiplier;
    
    return (basePrice * area * printTypeMultiplier / 1000).toFixed(2);
  };

  // Enviar pedido
  const submitOrder = () => {
    if (selectedImages.length === 0) {
      Alert.alert('Erro', 'Selecione pelo menos uma imagem');
      return;
    }

    if (!width || !height) {
      Alert.alert('Erro', 'Informe as dimensões da imagem');
      return;
    }

    if (!selectedFrameColor) {
      Alert.alert('Erro', 'Selecione uma cor para a moldura');
      return;
    }

    if (!customerName || !customerEmail || !customerPhone) {
      Alert.alert('Erro', 'Informe seus dados de contato');
      return;
    }

    // Envio para o backend
    const order = {
      images: selectedImages,
      dimensions: { width, height },
      frameColor: selectedFrameColor,
      printType: selectedPrintType,
      customer: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone
      },
      totalPrice: calculateTotal(),
      date: new Date().toISOString()
    };

    console.log('Pedido enviado:', order);

    // Mostrar confirmação
    Alert.alert(
      'Pedido Enviado',
      `Obrigado, ${customerName}! Seu pedido no valor de R$${calculateTotal()} foi enviado para a loja. Você receberá uma confirmação por e-mail.`,
      [{ text: 'OK', onPress: () => resetForm() }]
    );
  };

  // Limpar formulário após envio
  const resetForm = () => {
    setSelectedImages([]);
    setWidth('');
    setHeight('');
    setSelectedFrameColor(null);
    setSelectedPrintType(printTypes[0]);
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Galeria de Arte Digital</Text>
      
      {/* Seleção de Imagens */}
      <Text style={styles.sectionTitle}>Selecione as Imagens ({selectedImages.length} selecionadas)</Text>
      <View style={styles.imagesContainer}>
        {availableImages.map(img => (
          <TouchableOpacity 
            key={img.id}
            style={[
              styles.imageItem,
              selectedImages.some(i => i.id === img.id) && styles.selectedImage
            ]}
            onPress={() => toggleImageSelection(img)}
            onLongPress={() => previewImage(img)}
          >
            <Image source={img.image} style={styles.imageThumbnail} />
            <Text style={styles.imageName}>{img.name}</Text>
            <Text style={styles.imagePrice}>R$ {img.price}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dimensões */}
      <Text style={styles.sectionTitle}>Dimensões (cm)</Text>
      <View style={styles.dimensionsContainer}>
        <TextInput
          style={styles.input}
          placeholder="Largura"
          keyboardType="numeric"
          value={width}
          onChangeText={setWidth}
        />
        <Text style={styles.xSymbol}>X</Text>
        <TextInput
          style={styles.input}
          placeholder="Altura"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
        />
      </View>

      {/* Tipo de Impressão */}
      <Text style={styles.sectionTitle}>Tipo de Impressão</Text>
      <View style={styles.printTypesContainer}>
        {printTypes.map(type => (
          <TouchableOpacity
            key={type.id}
            style={[
              styles.printTypeOption,
              selectedPrintType.id === type.id && styles.selectedPrintType
            ]}
            onPress={() => setSelectedPrintType(type)}
          >
            <Text style={selectedPrintType.id === type.id ? styles.selectedPrintTypeText : styles.printTypeText}>
              {type.name} (x{type.multiplier})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Cor da Moldura */}
      <Text style={styles.sectionTitle}>Cor da Moldura</Text>
      <View style={styles.colorsContainer}>
        {frameColors.map(color => (
          <TouchableOpacity
            key={color.id}
            style={[
              styles.colorOption,
              { backgroundColor: color.value },
              selectedFrameColor?.id === color.id && styles.selectedColor
            ]}
            onPress={() => setSelectedFrameColor(color)}
          />
        ))}
      </View>
      {selectedFrameColor && (
        <Text style={styles.selectedColorText}>Cor selecionada: {selectedFrameColor.name}</Text>
      )}

      {/* Informações do Cliente */}
      <Text style={styles.sectionTitle}>Seus Dados</Text>
      <TextInput
        style={styles.customerInput}
        placeholder="Seu Nome Completo"
        value={customerName}
        onChangeText={setCustomerName}
      />
      <TextInput
        style={styles.customerInput}
        placeholder="Seu E-mail"
        keyboardType="email-address"
        value={customerEmail}
        onChangeText={setCustomerEmail}
      />
      <TextInput
        style={styles.customerInput}
        placeholder="Seu Telefone"
        keyboardType="phone-pad"
        value={customerPhone}
        onChangeText={setCustomerPhone}
      />

      {/* Resumo do Pedido */}
      <Text style={styles.sectionTitle}>Resumo do Pedido</Text>
      <View style={styles.orderSummary}>
        <Text style={styles.summaryText}>Itens: {selectedImages.length}</Text>
        <Text style={styles.summaryText}>Dimensões: {width || '--'}cm x {height || '--'}cm</Text>
        <Text style={styles.summaryText}>Tipo: {selectedPrintType.name}</Text>
        {selectedFrameColor && (
          <Text style={styles.summaryText}>Moldura: {selectedFrameColor.name}</Text>
        )}
        <Text style={styles.totalText}>Total: R$ {calculateTotal()}</Text>
      </View>

      {/* Botão de Envio */}
      <TouchableOpacity style={styles.submitButton} onPress={submitOrder}>
        <Text style={styles.submitButtonText}>Finalizar Pedido</Text>
      </TouchableOpacity>

      {/* Modal para visualização da imagem */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          {selectedImagePreview && (
            <>
              <Image source={selectedImagePreview.image} style={styles.fullSizeImage} />
              <Text style={styles.modalImageName}>{selectedImagePreview.name}</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Fechar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f8f9fa',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#2c3e50',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
    color: '#34495e',
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  imageItem: {
    width: '48%',
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'white',
    elevation: 2,
  },
  selectedImage: {
    borderWidth: 2,
    borderColor: '#3498db',
  },
  imageThumbnail: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  imageName: {
    padding: 8,
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 14,
  },
  imagePrice: {
    paddingBottom: 8,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  dimensionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: 'white',
    fontSize: 16,
  },
  xSymbol: {
    marginHorizontal: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  printTypesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  printTypeOption: {
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
  },
  selectedPrintType: {
    backgroundColor: '#3498db',
  },
  printTypeText: {
    color: '#2c3e50',
    fontWeight: '500',
  },
  selectedPrintTypeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  colorOption: {
    width: 45,
    height: 45,
    borderRadius: 25,
    margin: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 2,
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#3498db',
    transform: [{ scale: 1.1 }],
  },
  selectedColorText: {
    marginBottom: 15,
    fontStyle: 'italic',
    color: '#7f8c8d',
  },
  customerInput: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: 'white',
    fontSize: 16,
  },
  orderSummary: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
  },
  summaryText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#34495e',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#e74c3c',
  },
  submitButton: {
    backgroundColor: '#2ecc71',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 20,
    elevation: 3,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  fullSizeImage: {
    width: '100%',
    height: '80%',
    resizeMode: 'contain',
  },
  modalImageName: {
    color: 'white',
    fontSize: 20,
    marginTop: 20,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  closeButton: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default LadrilhoApp;