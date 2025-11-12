import { useState, useEffect } from 'react';

export function useTimer() {
    const [minutosConfig, setMinutosConfig] = useState(0);
    const [segundosRestantes, setSegundosRestantes] = useState(0);
    const [ativo, setAtivo] = useState(false);
    const [sessoesCompletas, setSessoesCompletas] = useState(0);
    const [totalSegundosEstudados, setTotalSegundosEstudados] = useState(0);
    const [duracaoSessaoAtual, setDuracaoSessaoAtual] = useState(null);
    const [mensagem, setMensagem] = useState('');

    // Função para alterar minutos de configuração
    function onChangeMinutos(value) {
        const val = parseInt(value, 10);
        const safe = Number.isNaN(val) ? 0 : Math.max(0, Math.min(999, val));
        setMinutosConfig(safe);
        if (!ativo) setSegundosRestantes(safe * 60);
    }

    // Função para iniciar o timer
    function iniciar() {
        setMensagem('');
        setSegundosRestantes(prev => {
            if (prev <= 0) {
                const novo = Math.max(1, minutosConfig) * 60;
                setDuracaoSessaoAtual(novo);
                return novo;
            }
            if (duracaoSessaoAtual == null) setDuracaoSessaoAtual(prev);
            return prev;
        });
        setAtivo(true);
    }

    // Função para pausar o timer
    function pausar() {
        setAtivo(false);
    }

    // Função para resetar o timer
    function resetar() {
        setAtivo(false);
        setSegundosRestantes(Math.max(0, minutosConfig) * 60);
        setDuracaoSessaoAtual(null);
        setMensagem('');
    }

    // Contagem regressiva
    useEffect(() => {
        if (!ativo) return;
        const id = setInterval(() => {
            setSegundosRestantes(prev => Math.max(0, prev - 1));
        }, 1000);
        return () => clearInterval(id);
    }, [ativo]);

    // Detectar quando chegar a zero
    useEffect(() => {
        if (segundosRestantes === 0 && ativo) {
            setAtivo(false);
            setSessoesCompletas(c => c + 1);
            setTotalSegundosEstudados(t => t + (duracaoSessaoAtual || 0));
            setMensagem('Tempo encerrado! Descansar que o caba não é de ferro');
            setDuracaoSessaoAtual(null);
        }
    }, [segundosRestantes, ativo, duracaoSessaoAtual]);

    return {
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
    };
}
