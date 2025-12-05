import { View, Text, StatusBar, ScrollView, StyleSheet } from "react-native";
import TaskItem from "../../src/components/TaskItem";
import { useCallback, useEffect, useState } from "react";
import { Database } from "../../src/data/Database";
import { useFocusEffect } from "expo-router";

export default function Tasks({ route, router }) {

    const [items, setItems] = useState([]);

    useFocusEffect(
        useCallback(() => {
            Database.getItems().then(items => setItems(items));
        }, [])
    );

    return(
        <View style={styles.container}>
            <StatusBar style="light" />
            <Text> Página para listar tarefas</Text>

            <ScrollView
                style={styles.scrollContainer}
                contentContainerStyle={styles.itemsContainer}
            >
                { items.map(item => {
                    return <TaskItem key={item.id} id={item.id} text={item.quantidade + ' de ' + item.descricao} />
                    })
                }

            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D93600',
    alignItems: 'center',
    justifyContent: 'center'
  },
  scrollContainer: {
    flex: 1,
    width: '90%'
  },
});