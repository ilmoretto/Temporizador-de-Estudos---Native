import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { formatTime } from '../utils/formatTime';

export default function TimerDisplay({ segundosRestantes, mensagem }) {
    const getDisplayStyle = () => {
        if (segundosRestantes === 0) {
            return styles.encerrado;
        } else if (segundosRestantes <= 60) {
            return styles.aviso;
        }
        return styles.normal;
    };

    return (
        <View style={styles.container}>
            <View style={[styles.display, getDisplayStyle()]}>
                <Text style={styles.tempo}>
                    {formatTime(segundosRestantes)}
                </Text>
            </View>
            {mensagem ? (
                <View style={styles.mensagemContainer}>
                    <Text style={styles.mensagem}>{mensagem}</Text>
                </View>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 20,
    },
    display: {
        padding: 30,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    normal: {
        backgroundColor: '#ffffff',
    },
    aviso: {
        backgroundColor: '#ffeb3b',
    },
    encerrado: {
        backgroundColor: '#f44336',
    },
    tempo: {
        fontSize: 48,
        fontWeight: 'bold',
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        color: '#036635',
    },
    mensagemContainer: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 5,
        marginTop: 15,
        alignItems: 'center',
    },
    mensagem: {
        color: '#036635',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 16,
    },
});