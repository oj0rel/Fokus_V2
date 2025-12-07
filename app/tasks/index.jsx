import {
  View,
  Text,
  StatusBar,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform
} from "react-native";
import TaskItem from "../../src/components/TaskItem";
import { useCallback, useState } from "react";
import { Database } from "../../src/data/Database";
import { useFocusEffect, useRouter } from "expo-router";

export default function Tasks() {
  const [items, setItems] = useState([]);
  const router = useRouter();

  const loadData = useCallback(() => {
    Database.getItems().then((items) => setItems(items));
  }, []);

  useFocusEffect(loadData);

  function handleDelete(id) {
    if (Platform.OS === 'web') {
       if (confirm("Tem certeza que deseja excluir?")) {
           Database.deleteItem(id).then(() => loadData());
       }
       return;
    }

    Alert.alert("Excluir", "Tem certeza que deseja excluir este item?", [
        { text: "Cancelar", style: "cancel" },
        {
            text: "Sim",
            onPress: async () => {
                await Database.deleteItem(id);
                loadData();
            }
        }
    ]);
  }

  async function handleStatusChange(item) {
    const novoStatus = !item.concluido;
    const itemAtualizado = { ...item, concluido: novoStatus };
    await Database.saveItem(itemAtualizado, item.id);
    loadData();
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.headerTitle}>Minhas Tarefas</Text>
      
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.itemsContainer}
      >
        {items.map((item) => (
            <TaskItem
                key={item.id}
                item={item}
                onDelete={() => handleDelete(item.id)}
                onComplete={() => handleStatusChange(item)}
            />
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/add-task")}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#021123',
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    marginTop: 60,
    marginBottom: 30,
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold'
  },
  scrollContainer: {
    flex: 1,
    width: "90%",
  },
  itemsContainer: {
    paddingBottom: 120,
    gap: 16
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 64,
    height: 64,
    backgroundColor: '#144480',
    borderRadius: 32,
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fabText: {
    color: "white", 
    fontSize: 32,
    fontWeight: '400',
  }
});