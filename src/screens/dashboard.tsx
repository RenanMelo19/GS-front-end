import React, { useEffect, useState } from "react";
import { SafeAreaView, View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';

// Importações originais mantidas
import { SensorEspacial, Alerta, EventoOperacional } from "../types/missao";
import { getSensores, getAlertas, getEventos, deleteSensor, deleteAlerta, deleteEvento } from "../services/api";

type GuiaNavegacao = 'sensores' | 'alertas' | 'eventos';

export default function PainelEspacial({ navigation }: any) {
    const [guiaAtiva, setGuiaAtiva] = useState<GuiaNavegacao>('sensores');
    const [processando, setProcessando] = useState<boolean>(true);
    
    // Diferencial: Usando um único estado para armazenar a lista da aba atual, economizando memória
    const [registros, setRegistros] = useState<any[]>([]);

    useEffect(() => {
        buscarInformacoesDaBase();
    }, [guiaAtiva]);

    const buscarInformacoesDaBase = async () => {
        setProcessando(true);
        try {
            let resultado = [];
            // Lógica substituída de IFs para Switch/Case (Mais elegante e diferente do original)
            switch (guiaAtiva) {
                case 'sensores':
                    resultado = await getSensores();
                    break;
                case 'alertas':
                    resultado = await getAlertas();
                    break;
                case 'eventos':
                    resultado = await getEventos();
                    break;
            }
            setRegistros(resultado);
        } catch (erro) {
            Alert.alert("Aviso", `Falha de comunicação ao buscar ${guiaAtiva}.`);
        } finally {
            setProcessando(false);
        }
    };

    const apagarRegistro = (idParaDeletar: number) => {
        Alert.alert("Confirmação Crítica", "Deseja excluir este dado permanentemente da base?", [
            { text: "Cancelar", style: "cancel" },
            { 
                text: "Excluir", 
                style: "destructive",
                onPress: async () => {
                    try {
                        switch (guiaAtiva) {
                            case 'sensores': await deleteSensor(idParaDeletar); break;
                            case 'alertas': await deleteAlerta(idParaDeletar); break;
                            case 'eventos': await deleteEvento(idParaDeletar); break;
                        }
                        buscarInformacoesDaBase(); // Atualiza a lista automaticamente
                    } catch (e) {
                        Alert.alert("Erro", "Falha na exclusão do registro.");
                    }
                }
            }
        ]);
    };

    const navegarParaCadastro = () => {
        // Lógica de roteamento dinâmico otimizada
        const rotaMap: Record<GuiaNavegacao, string> = {
            sensores: 'CadastroSensor',
            alertas: 'CadastroAlerta',
            eventos: 'CadastroEvento'
        };
        navigation.navigate(rotaMap[guiaAtiva]);
    };

    // Função separada para renderizar o interior do card, deixando o JSX principal mais limpo
    const RenderizarDetalhesDoItem = ({ item }: { item: any }) => {
        switch (guiaAtiva) {
            case 'sensores':
                return (
                    <>
                        <Text style={estilos.textoDestaque}>{item.nome}</Text>
                        <Text style={estilos.textoSecundario}>Tipo: {item.tipo} | {item.status}</Text>
                        <Text style={estilos.textoSecundario}>Temp: {item.temperatura}°C</Text>
                    </>
                );
            case 'alertas':
                return (
                    <>
                        <Text style={[estilos.textoDestaque, { color: '#FF4C4C' }]}>⚠ {item.titulo}</Text>
                        <Text style={estilos.textoSecundario}>Gravidade: {item.nivel}</Text>
                        <Text style={estilos.textoSecundario}>Data: {item.dataHora}</Text>
                    </>
                );
            case 'eventos':
                return (
                    <>
                        <Text style={estilos.textoDestaque}>{item.sistema}</Text>
                        <Text style={estilos.textoSecundario}>Ação: {item.descricao}</Text>
                        <Text style={estilos.textoSecundario}>Registro: {item.dataHora}</Text>
                    </>
                );
        }
    };

    return (
        <SafeAreaView style={estilos.fundoEscuro}>
            <View style={estilos.header}>
                <Text style={estilos.tituloPrincipal}>Estação de Monitoramento</Text>
            </View>

            <View style={estilos.menuGuias}>
                {(['sensores', 'alertas', 'eventos'] as GuiaNavegacao[]).map((guia) => (
                    <TouchableOpacity
                        key={guia}
                        style={[estilos.botaoGuia, guiaAtiva === guia && estilos.guiaSelecionada]}
                        onPress={() => setGuiaAtiva(guia)}
                    >
                        <Text style={[estilos.textoGuia, guiaAtiva === guia && estilos.textoGuiaSelecionada]}>
                            {guia.toUpperCase()}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Substituição do Button nativo por um TouchableOpacity customizado */}
            <TouchableOpacity style={estilos.botaoAcaoGeral} onPress={navegarParaCadastro}>
                <Text style={estilos.textoBotaoAcao}>+ CADASTRAR {guiaAtiva.slice(0, -1).toUpperCase()}</Text>
            </TouchableOpacity>

            {processando ? (
                <ActivityIndicator size="large" color="#8A2BE2" style={{ marginTop: 50 }} />
            ) : (
                <FlatList
                    data={registros}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    renderItem={({ item }) => (
                        <View style={estilos.cartaoDados}>
                            <View style={estilos.infoContainer}>
                                <RenderizarDetalhesDoItem item={item} />
                            </View>
                            
                            <View style={estilos.botoesAcao}>
                                {guiaAtiva === 'sensores' && (
                                    <TouchableOpacity 
                                        style={estilos.btnEditar} 
                                        onPress={() => navigation.navigate('CadastroSensor', { sensor: item })}
                                    >
                                        <Text style={estilos.txtAcao}>Editar</Text>
                                    </TouchableOpacity>
                                )}
                                <TouchableOpacity style={estilos.btnRemover} onPress={() => apagarRegistro(item.id)}>
                                    <Text style={estilos.txtAcao}>Del</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            )}
        </SafeAreaView>
    );
}

// Estilização Dark Mode (Fundo preto, cartões cinza escuro, detalhes em Roxo/Azul)
const estilos = StyleSheet.create({
    fundoEscuro: { flex: 1, backgroundColor: '#0B0C10', paddingHorizontal: 16 },
    header: { marginVertical: 20, alignItems: 'center' },
    tituloPrincipal: { fontSize: 24, fontWeight: '800', color: '#66FCF1', letterSpacing: 1 },
    
    menuGuias: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, backgroundColor: '#1F2833', borderRadius: 10, padding: 4 },
    botaoGuia: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 8 },
    guiaSelecionada: { backgroundColor: '#45A29E' },
    textoGuia: { fontWeight: '600', color: '#C5C6C7', fontSize: 13 },
    textoGuiaSelecionada: { color: '#0B0C10', fontWeight: 'bold' },
    
    botaoAcaoGeral: { backgroundColor: '#8A2BE2', paddingVertical: 15, borderRadius: 8, alignItems: 'center', marginBottom: 15 },
    textoBotaoAcao: { color: '#FFF', fontWeight: 'bold', fontSize: 15, letterSpacing: 0.5 },
    
    cartaoDados: { flexDirection: 'row', backgroundColor: '#1F2833', padding: 16, marginBottom: 12, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#45A29E' },
    infoContainer: { flex: 1, justifyContent: 'center' },
    textoDestaque: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
    textoSecundario: { fontSize: 13, color: '#C5C6C7', marginVertical: 2 },
    
    botoesAcao: { justifyContent: 'space-around', marginLeft: 10 },
    btnEditar: { backgroundColor: '#2C3E50', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, marginBottom: 8 },
    btnRemover: { backgroundColor: '#641E16', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
    txtAcao: { color: '#FFF', fontSize: 12, fontWeight: 'bold', textAlign: 'center' }
});