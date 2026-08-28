
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View, FlatList } from "react-native";

export default function Home() {
    // Exemplo de dados fictícios para o FlatList não quebrar
    const dados = [
        { id: '1', nome: 'Item 1' },
        { id: '2', nome: 'Item 2' },
    ];

    return (
        <View style={s.screen}>
            <TouchableOpacity onPress={() => router.push('/')}>
                <Text style={s.btnText}>Sair</Text>
            </TouchableOpacity>

            {/* Formato correto de comentário dentro do JSX: */}
            {/* 
            <FlatList 
                data={dados} 
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Text>{item.nome}</Text>
                )}
            /> 
            */}
        </View>
    );
}

const s = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    btnText: {
        fontSize: 18,
        color: 'red',
        marginBottom: 20,
    }
});
