import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function TimerControls({ 
    minutosConfig, 
    onChangeMinutos, 
    iniciar, 
    pausar, 
    resetar, 
    ativo, 
    segundosRestantes 
}) {
    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Minutos por sessão</Text>
                <TextInput
                    style={[styles.input, ativo && styles.inputDisabled]}
                    value={minutosConfig.toString()}
                    onChangeText={onChangeMinutos}
                    keyboardType="numeric"
                    editable={!ativo}
                    placeholder="0"
                    placeholderTextColor="#999"
                />
            </View>

            <View style={styles.buttonsContainer}>
                <TouchableOpacity 
                    style={[
                        styles.button, 
                        styles.startButton,
                        (ativo && segundosRestantes > 0) && styles.buttonDisabled
                    ]}
                    onPress={iniciar}
                    disabled={ativo && segundosRestantes > 0}
                >
                    <Text style={[styles.buttonText, (ativo && segundosRestantes > 0) && styles.buttonTextDisabled]}>
                        Iniciar
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[
                        styles.button, 
                        styles.pauseButton,
                        !ativo && styles.buttonDisabled
                    ]}
                    onPress={pausar}
                    disabled={!ativo}
                >
                    <Text style={[styles.buttonText, !ativo && styles.buttonTextDisabled]}>
                        Pausar
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.button, styles.resetButton]}
                    onPress={resetar}
                >
                    <Text style={styles.buttonText}>
                        Resetar
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 20,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#ffffff',
        borderRadius: 5,
        borderWidth: 2,
        borderColor: '#ffffff',
        padding: 12,
        fontSize: 16,
        textAlign: 'center',
        color: '#036635',
    },
    inputDisabled: {
        backgroundColor: '#cccccc',
        color: '#666666',
    },
    buttonsContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    button: {
        flex: 1,
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    startButton: {
        backgroundColor: '#ffffff',
    },
    pauseButton: {
        backgroundColor: '#ffffff',
    },
    resetButton: {
        backgroundColor: '#ffffff',
    },
    buttonDisabled: {
        backgroundColor: '#cccccc',
        opacity: 0.5,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#036635',
    },
    buttonTextDisabled: {
        color: '#666666',
    },
});