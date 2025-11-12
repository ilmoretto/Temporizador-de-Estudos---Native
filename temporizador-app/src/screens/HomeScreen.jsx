import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useTimer } from '../hooks/useTimer';
import TimerDisplay from '../components/TimerDisplay';
import TimerControls from '../components/TimerControls';
import StatsSummary from '../components/StatsSummary';

export default function HomeScreen() {
    const {
        minutosConfig,
        segundosRestantes,
        ativo,
        sessoesCompletas,
        totalSegundosEstudados,
        mensagem,
        onChangeMinutos,
        iniciar,
        pausar,
        resetar
    } = useTimer();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                <Text style={styles.title}>Método Palmeidoro</Text>
                
                <TimerControls
                    minutosConfig={minutosConfig}
                    onChangeMinutos={onChangeMinutos}
                    iniciar={iniciar}
                    pausar={pausar}
                    resetar={resetar}
                    ativo={ativo}
                    segundosRestantes={segundosRestantes}
                />
                
                <TimerDisplay
                    segundosRestantes={segundosRestantes}
                    mensagem={mensagem}
                />
                
                <StatsSummary
                    sessoesCompletas={sessoesCompletas}
                    totalSegundosEstudados={totalSegundosEstudados}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#036635',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 30,
        marginTop: 20,
    },
});