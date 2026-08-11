// src/components/ImagePickerComponent.js

// Importa as bibliotecas necessárias
import React, { useState } from 'react';
import { View, Text, Button, Image, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// Define o componente funcional
const ImagePickerComponent = () => {
  // Estado para armazenar a URI da imagem selecionada
  const [imageUri, setImageUri] = useState(null);
  // Estado para armazenar a mensagem exibida quando a permissão é recusada
  const [permissionError, setPermissionError] = useState(null);

  // Função para solicitar permissão e abrir a galeria
  const selectImage = async () => {
    try {
      // Solicita permissão para acessar a galeria
      const { status, canAskAgain } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      // Verifica se a permissão foi concedida
      if (status !== 'granted') {
        // Trata o cenário de recusa: avisa o usuário e registra o estado na tela
        const mensagem = canAskAgain
          ? 'Permissão para acessar a galeria foi negada.'
          : 'Permissão negada permanentemente. Libere o acesso à galeria nas configurações do dispositivo.';

        setPermissionError(mensagem);
        Alert.alert('Permissão Negada', mensagem);
        return;
      }

      // Permissão concedida: limpa qualquer aviso anterior
      setPermissionError(null);

      // Abre a galeria para seleção de imagem
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'], // Apenas imagens
        allowsEditing: true, // Permite edição básica
        quality: 1, // Qualidade da imagem (1 é a melhor)
      });

      // Verifica se o usuário cancelou a operação
      if (result.canceled) {
        Alert.alert('Operação Cancelada', 'Você cancelou a seleção de imagem.');
        return;
      }

      // Define a URI da imagem selecionada no estado
      setImageUri(result.assets[0].uri);
    } catch (error) {
      // Trata possíveis falhas ao acessar a galeria
      Alert.alert('Erro', 'Ocorreu um erro ao acessar a galeria.');
      console.error(error);
    }
  };

  return (
    // Contêiner principal com estilo centralizado
    <View style={styles.container}>
      {/* Botão para selecionar imagem */}
      <Button title="Selecionar Imagem" onPress={selectImage} />

      {/* Mensagem exibida quando o usuário recusa a permissão */}
      {permissionError && <Text style={styles.error}>{permissionError}</Text>}

      {/* Exibe a imagem selecionada, se houver */}
      {imageUri && (
        <Image
          source={{ uri: imageUri }} // Fonte da imagem
          style={styles.image} // Estilo da imagem
        />
      )}
    </View>
  );
};

// Define os estilos utilizados no componente
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center', // Centraliza verticalmente
    alignItems: 'center', // Centraliza horizontalmente
    padding: 20, // Espaçamento interno
    backgroundColor: '#fff', // Cor de fundo branca
  },
  image: {
    width: 200, // Largura da imagem
    height: 200, // Altura da imagem
    marginTop: 20, // Espaçamento acima da imagem
    borderRadius: 10, // Bordas arredondadas
  },
  error: {
    marginTop: 12, // Espaçamento acima do texto
    color: '#b00020', // Cor de destaque para erro
    textAlign: 'center', // Centraliza o texto
  },
});

// Exporta o componente para uso externo
export default ImagePickerComponent;
