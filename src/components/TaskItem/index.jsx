import { TouchableOpacity, StyleSheet, View, Text } from "react-native";
import { IconCheck, IconPencil, IconTrash } from "../Icons";
import { useRouter } from "expo-router";

export default function TaskItem({ item, onDelete, onComplete }) {
    const router = useRouter();

    function handleEditPress() {
        router.push({
            pathname: "/add-task",
            params: {
                id: item.id,
                descricao: item.descricao,
                quantidade: item.quantidade
            }
        });
    }

    return (
        <View style={[
            styles.container,
            item.concluido ? styles.containerConcluido : styles.containerPendente
        ]}>
            
            <TouchableOpacity 
                onPress={onComplete} 
                style={styles.iconButton}
            >
                <IconCheck color='#fff' />
            </TouchableOpacity>

            <View style={styles.contentContainer}>
                <Text 
                    style={[
                        styles.descriptionText,
                        item.concluido && styles.textConcluido
                    ]}
                    numberOfLines={1} 
                    ellipsizeMode="tail"
                >
                    {item.descricao}
                </Text>

                <View style={styles.quantityBadge}>
                    <Text style={styles.quantityText}>
                        {item.quantidade}
                    </Text>
                </View>
            </View>

            <View style={styles.actionsContainer}>
                <TouchableOpacity 
                    onPress={handleEditPress} 
                    style={styles.iconButton}
                >
                    <IconPencil color='#fff' />
                </TouchableOpacity>

                <TouchableOpacity 
                    onPress={onDelete}
                    style={[styles.iconButton, { marginLeft: 4 }]}
                    activeOpacity={0.6} 
                >
                    <IconTrash color='#fff' />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 24,
        marginBottom: 8,
        borderWidth: 2,
    },
    containerPendente: {
        backgroundColor: '#14448080', 
        borderColor: '#144480',
    },
    containerConcluido: {
        backgroundColor: '#0a2a1a80', 
        borderColor: '#2e7d32', 
    },
    contentContainer: {
        flex: 1, 
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', 
        paddingHorizontal: 12,
    },
    descriptionText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '500',
        flex: 1, 
        marginRight: 10,
    },
    quantityBadge: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)'
    },
    quantityText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    textConcluido: {
        textDecorationLine: 'line-through',
        color: '#98A0A8'
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        padding: 8,
        alignItems: 'center',
        justifyContent: 'center',
    }
});