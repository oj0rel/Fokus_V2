import AsyncStorage from "@react-native-async-storage/async-storage";

async function getItems() {
  try {
    const response = await AsyncStorage.getItem('items');
    if (response) {
      return JSON.parse(response);
    }
    return [];
  } catch (error) {
    console.error("Erro ao buscar itens:", error);
    return [];
  }
}

async function getItem(id) {
  const savedItems = await getItems();
  return savedItems.find(item => item.id === id);
}

async function saveItem(listItem, id) {
  try {
    const savedItems = await getItems();

    if (id) {
      const index = savedItems.findIndex(item => item.id === id);
      if (index >= 0) {
        savedItems[index] = { ...listItem, id: id };
      }
    } else {
      listItem.id = new Date().getTime();
      listItem.concluido = false;
      savedItems.push(listItem);
    }

    return AsyncStorage.setItem('items', JSON.stringify(savedItems));
  } catch (error) {
    console.error("Erro ao salvar:", error);
  }
}

async function deleteItem(id) {
  try {
    let savedItems = await getItems();
    
    // CORREÇÃO: Converter ambos para String garante que a comparação funcione
    // independentemente de ser número ou texto.
    const newItems = savedItems.filter(item => String(item.id) !== String(id));
    
    // Log para depuração (verifique isso no terminal)
    console.log(`Tentando excluir ID: ${id}`);
    console.log(`Itens antes: ${savedItems.length}, Itens depois: ${newItems.length}`);
    
    return AsyncStorage.setItem('items', JSON.stringify(newItems));
  } catch (error) {
    console.error("Erro ao excluir:", error);
  }
}

export const Database = {
  saveItem,
  getItems,
  getItem,
  deleteItem
};