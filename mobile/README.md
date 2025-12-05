# Nebula AI - Mobile App

Aplicativo mobile do Nebula AI, um assistente inteligente que funciona como um agente para executar tarefas complexas.

## 🚀 Características

- **Interface Nativa**: Desenvolvido em React Native para Android e iOS
- **Sistema de Créditos**: Gerenciamento de créditos para uso do AI
- **Planos de Assinatura**: Nebula Lite (grátis), Nebula (R$30), Nebula Ultra (R$50)
- **Notificações Push**: Receba notificações quando suas tarefas forem concluídas
- **Funcionamento em Background**: O app continua processando tarefas mesmo fechado
- **Autenticação Segura**: Login/registro com JWT tokens
- **Interface Moderna**: Design inspirado no logo Nebula com tema escuro

## 📱 Funcionalidades

### Autenticação
- Login e registro de usuários
- Validação de email
- Tokens JWT para segurança

### Dashboard
- Visão geral dos créditos disponíveis
- Lista de tarefas recentes
- Acesso rápido para criar novas tarefas
- Gerenciamento de planos

### Tarefas
- Criação de tarefas para o AI
- Acompanhamento do status em tempo real
- Histórico completo de tarefas
- Notificações de conclusão

### Planos
- Nebula Lite: Grátis com funcionalidades básicas
- Nebula: R$30/mês com mais créditos e recursos
- Nebula Ultra: R$50/mês com créditos ilimitados

## 🛠️ Tecnologias

- **React Native**: Framework principal
- **TypeScript**: Tipagem estática
- **React Navigation**: Navegação entre telas
- **AsyncStorage**: Armazenamento local
- **Axios**: Requisições HTTP
- **Push Notifications**: Notificações nativas

## 📦 Instalação

1. **Pré-requisitos**:
   ```bash
   # Node.js 16+
   # React Native CLI
   # Android Studio (para Android)
   # Xcode (para iOS)
   ```

2. **Instalar dependências**:
   ```bash
   cd mobile
   npm install
   ```

3. **Configurar ambiente**:
   ```bash
   # Para Android
   npx react-native run-android
   
   # Para iOS
   npx react-native run-ios
   ```

## 🔧 Configuração

### Backend URL
Edite o arquivo `src/services/ApiService.ts` para apontar para seu servidor:

```typescript
private baseURL = 'https://seu-servidor.com'; // Altere aqui
```

### Notificações Push
Para produção, configure:
- Firebase Cloud Messaging (Android)
- Apple Push Notification Service (iOS)

## 📱 Estrutura do Projeto

```
mobile/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── NebulaLogo.tsx  # Logo animado
│   │   └── TaskCard.tsx    # Card de tarefa
│   ├── screens/            # Telas principais
│   │   ├── LoginScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── TaskScreen.tsx
│   │   └── PlansScreen.tsx
│   ├── services/           # Serviços e APIs
│   │   ├── ApiService.ts
│   │   ├── AuthService.ts
│   │   ├── TaskService.ts
│   │   └── NotificationService.ts
│   ├── types/              # Tipos TypeScript
│   │   ├── User.ts
│   │   ├── Task.ts
│   │   └── Plan.ts
│   └── App.tsx             # Componente principal
├── android/                # Configurações Android
├── ios/                    # Configurações iOS
└── package.json
```

## 🎨 Design

O app segue o design system do Nebula AI:
- **Cores principais**: Verde (#4CAF50), Azul escuro (#1a1a2e)
- **Tipografia**: Roboto (Android), San Francisco (iOS)
- **Ícones**: Emojis nativos para melhor compatibilidade
- **Logo**: Componente customizado baseado no logo fornecido

## 🔔 Notificações

O app suporta notificações para:
- ✅ Tarefa concluída com sucesso
- ❌ Tarefa falhou
- ⚠️ Créditos baixos
- 📱 Lembretes personalizados

## 🚀 Deploy

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
```bash
# Abrir no Xcode e fazer build para App Store
open ios/NebulaApp.xcworkspace
```

## 📄 Licença

Este projeto é propriedade privada. Todos os direitos reservados.

## 🤝 Suporte

Para suporte técnico, entre em contato através do app ou visite nossa documentação online.