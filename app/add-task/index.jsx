import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useNavigation } from "expo-router";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { Database } from "../../src/data/Database";

export default function AddTask() {
    const [descricao, setDescricao] = useState('');
    const [quantidade, setQuantidade] = useState('');

    function handleDescriptionChange(descricao) {
        setDescricao(descricao);
    }

    function handleQuantityChange(quantidade) {
        setQuantidade(quantidade);
    }

    async function handleButtonPress() {
        const listItem = {
            descricao,
            quantidade: parseInt(quantidade)
        };

        console.log({
            id: new Date().getTime(),
            descricao,
            quantidade
        });

        Database.saveItem(listItem)
        .then(response => router.navigate('/tasks', listItem));
        
    }

    return(
        <View style={styles.container}>
            <Text> Página para adicionar tarefa </Text>

                <Text style={styles.title}>Item para adicionar</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        onChangeText={handleDescriptionChange}
                        placeholder="O que você precisa adicionar ?"
                        clearButtonMode="always"
                    />

                    <TextInput
                        style={styles.input}
                        onChangeText={handleQuantityChange}
                        placeholder="Digite a quantidade"
                        keyboardType="numeric"
                        clearButtonMode="always"
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleButtonPress}
                    >
                        <Text style={styles.buttonText}>Salvar</Text>
                    </TouchableOpacity>
                </View>
                <StatusBar style="light" />
            </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D93600',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 50,
  },
  inputContainer: {
    flex: 1,
    marginTop: 30,
    width: '90%',
    padding: 20,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'stretch',
    backgroundColor: '#fff'
  },
  input: {
    marginTop: 10,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 24,
    fontSize: 16,
    alignItems: 'stretch'
  },
  button: {
    marginTop: 10,
    height: 60,
    backgroundColor: 'blue',
    borderRadius: 10,
    paddingHorizontal: 24,
    fontSize: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 20,
    shadowOpacity: 20,
    shadowColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});