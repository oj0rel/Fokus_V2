import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { Database } from "../../src/data/Database";

export default function AddTask() {
    const [descricao, setDescricao] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    const params = useLocalSearchParams();
    const { id, descricao: prevDesc, quantidade: prevQuant } = params;

    useFocusEffect(
        useCallback(() => {
            if (id) {
                setIsEditing(true);
                setDescricao(prevDesc);
                setQuantidade(String(prevQuant));
            } else {
                setIsEditing(false);
                setDescricao('');
                setQuantidade('');
            }
        }, [id])
    );

    async function handleButtonPress() {
        const listItem = {
            descricao,
            quantidade: Number(quantidade)
        };

        await Database.saveItem(listItem, id ? Number(id) : null)
        .then(response => {
            router.push('/tasks'); 
        });
    }

    return(
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Text style={styles.headerTitle}>
              { isEditing ? "Editando Tarefa" : "Criando Nova Tarefa"}
            </Text>

            <View style={styles.formContainer}>
                <Text style={styles.label}>Item para adicionar</Text>
                
                <TextInput
                    style={styles.input}
                    onChangeText={setDescricao}
                    value={descricao}
                    placeholder="O que você precisa adicionar?"
                    placeholderTextColor="#98A0A8"
                    clearButtonMode="always"
                />

                <TextInput
                    style={styles.input}
                    onChangeText={setQuantidade}
                    value={quantidade}
                    placeholder="Digite a quantidade"
                    placeholderTextColor="#98A0A8"
                    keyboardType="numeric"
                    clearButtonMode="always"
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleButtonPress}
                >
                    <Text style={styles.buttonText}>
                      { isEditing ? "Atualizar" : "Salvar" }
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#021123',
    alignItems: 'center',
  },
  headerTitle: {
    marginTop: 60,
    color: '#fff', 
    fontSize: 22,
    fontWeight: 'bold',
  },
  formContainer: {
    flex: 1,
    marginTop: 40,
    width: '90%',
    alignItems: 'stretch',
    gap: 20
  },
  label: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 8,
    fontWeight: '600'
  },
  input: {
    height: 60,
    backgroundColor: '#14448080', 
    borderRadius: 16,
    paddingHorizontal: 24,
    fontSize: 16,
    color: '#fff',
    borderWidth: 2,
    borderColor: '#144480'
  },
  button: {
    marginTop: 20,
    height: 60,
    backgroundColor: '#144480',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18
  }
});