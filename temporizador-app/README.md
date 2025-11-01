## Temporizador de Estudos (estrutura inicial)

Este repositório contém apenas a estrutura inicial do app em React Native, sem implementação das funcionalidades.

### Estrutura
- `src/components/TimerDisplay.jsx`
- `src/components/TimerControls.jsx`
- `src/components/StatsSummary.jsx`
- `src/screens/HomeScreen.jsx`
- `src/hooks/useTimer.js`
- `src/utils/formatTime.js`

### Rodando o projeto (quando implementado)
1. Instale dependências: `npm install`
2. Inicie no Expo (se aplicável) ou React Native CLI:
   - Expo: `npx expo start`
   - Android: `npx react-native run-android`
   - iOS: `npx react-native run-ios`

### Próximos passos (implementação futura)
- Implementar o hook `useTimer` com os estados: `segundosRestantes`, `ativo`, `sessoesCompletas` e opcional `tempoInicialEmMinutos`.
- Criar os efeitos (`useEffect`) para o `setInterval` e detecção de `segundosRestantes === 0`.
- Montar a `HomeScreen` utilizando os componentes (`TimerDisplay`, `TimerControls`, `StatsSummary`).
- Aplicar os requisitos de UI com `View`, `Text`, `TextInput`, `Pressable/TouchableOpacity` e teclado numérico.

