import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatTime } from '../utils/formatTime';

export default function StatsSummary({ sessoesCompletas, totalSegundosEstudados }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Estatísticas</Text>
            
            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Sessões completas:</Text>
                    <Text style={styles.statValue}>{sessoesCompletas}</Text>
                </View>
                
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Tempo estudado:</Text>
                    <Text style={styles.statValue}>{formatTime(totalSegundosEstudados)}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 30,
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 15,
    },
    statsContainer: {
        gap: 10,
    },
    statItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 16,
        color: '#ffffff',
        fontWeight: '500',
    },
    statValue: {
        fontSize: 16,
        color: '#ffffff',
        fontWeight: 'bold',
    },
});