# 🌌 Nebula AI - Assistente Inteligente

Uma aplicação AI completa inspirada na Manus, com sistema de créditos, planos de assinatura e funcionamento em background. Disponível em versões mobile (React Native) e web (React).

## 🚀 Visão Geral

O Nebula AI é um assistente inteligente que funciona como um agente, capaz de executar tarefas complexas para os usuários. O sistema inclui:

- **App Mobile**: React Native com funcionamento em background
- **Versão Web**: Interface React para testes e demonstração
- **Backend**: Node.js com APIs RESTful
- **Sistema de Créditos**: Monetização baseada em uso
- **Planos de Assinatura**: Três tiers de serviço

## 📱 Aplicativo Mobile

### Características Principais
- ✅ Interface nativa React Native
- ✅ Logo Nebula customizado e animado
- ✅ Sistema de autenticação (login/registro)
- ✅ Dashboard com visão geral de créditos
- ✅ Criação e acompanhamento de tarefas
- ✅ Notificações push para conclusão de tarefas
- ✅ Funcionamento em background
- ✅ Gerenciamento de planos de assinatura

### Telas Implementadas
1. **Login/Registro**: Autenticação segura com JWT
2. **Dashboard**: Visão geral, créditos, tarefas recentes
3. **Nova Tarefa**: Interface para criar tarefas para o AI
4. **Planos**: Gerenciamento de assinaturas

## 🌐 Versão Web

### Características
- ✅ Interface React responsiva
- ✅ Mesmo design system do mobile
- ✅ Todas as funcionalidades do app mobile
- ✅ Otimizada para testes e demonstração
- ✅ Build de produção integrado ao backend

### Acesso
- **Frontend**: Porta 3000 (servidor estático)
- **Backend API**: Porta 5000
- **URL**: http://localhost:3000

## 🔧 Backend

### APIs Implementadas
- ✅ `/api/auth/*` - Autenticação (login, registro, validação)
- ✅ `/api/tasks/*` - Gerenciamento de tarefas
- ✅ `/api/plans` - Planos de assinatura
- ✅ `/api/health` - Health check

### Características
- ✅ Node.js com Express
- ✅ JWT para autenticação
- ✅ Mock database em memória
- ✅ Processamento de tarefas simulado
- ✅ Sistema de créditos funcional

## 💰 Planos de Assinatura

### Nebula Lite (Grátis)
- 10 créditos/mês
- Tarefas básicas
- Suporte por email

### Nebula (R$ 30/mês)
- 100 créditos/mês
- Tarefas avançadas
- Processamento prioritário
- Suporte chat

### Nebula Ultra (R$ 50/mês)
- Créditos ilimitados
- Todas as funcionalidades
- Processamento ultra-rápido
- Suporte 24/7

## 🛠️ Tecnologias

### Mobile
- React Native 0.72
- TypeScript
- React Navigation
- AsyncStorage
- Push Notifications
- Background Tasks

### Web
- React 18
- TypeScript
- TailwindCSS
- Vite
- Responsive Design

### Backend
- Node.js 18
- Express
- JWT
- CORS
- Mock Database

## 📦 Estrutura do Projeto

```
Nebula_mobile-/
├── mobile/                 # App React Native
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── screens/        # Telas principais
│   │   ├── services/       # APIs e serviços
│   │   ├── types/          # Tipos TypeScript
│   │   └── App.tsx
│   ├── android/            # Configurações Android
│   └── package.json
├── web/                    # Versão Web React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   ├── dist/               # Build de produção
│   └── package.json
├── backend/                # Servidor Node.js
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   └── server.js
├── simple-server.js        # Servidor estático para web
└── README.md
```

## 🚀 Como Executar

### Instalação Rápida (Recomendado)
```bash
# Clone o repositório
git clone https://github.com/josemartinez080922-spec/Nebula_mobile-.git
cd Nebula_mobile-

# Instale todas as dependências
npm run install-all

# Inicie backend + web
npm start
```

**Acesse:** http://localhost:3000

### Instalação Manual

#### 1. Backend
```bash
cd backend
npm install
npm start
# Servidor rodando na porta 5000
```

#### 2. Versão Web
```bash
cd web
npm install
npm run build
cd ..
node start-web.js
# Acesse: http://localhost:3000
```

#### 3. App Mobile
```bash
cd mobile
npm install

# Android
npx react-native run-android

# iOS
npx react-native run-ios
```

> 📋 **Veja o arquivo [INSTALL.md](./INSTALL.md) para instruções detalhadas**

## 🔐 Autenticação

### Usuário Demo
- **Email**: demo@nebula.ai
- **Senha**: demo123
- **Plano**: Nebula (100 créditos)

### Novos Usuários
- Registro automático com plano Nebula Lite
- 10 créditos iniciais
- Upgrade disponível via interface

## 🔔 Notificações

O sistema suporta notificações para:
- ✅ Tarefa concluída
- ❌ Tarefa falhou
- ⚠️ Créditos baixos
- 📱 Lembretes personalizados

## 🎨 Design System

### Cores
- **Primária**: Verde Nebula (#4CAF50)
- **Background**: Azul escuro (#1a1a2e)
- **Secundária**: Azul médio (#16213e)
- **Accent**: Dourado (#FFD700)

### Logo
- Componente customizado baseado no logo fornecido
- Animações suaves
- Responsivo para diferentes tamanhos

## 📱 Funcionalidades Mobile Específicas

### Background Processing
- Tarefas continuam processando com app fechado
- Service workers para Android
- Background app refresh para iOS

### Notificações Push
- Firebase Cloud Messaging (Android)
- Apple Push Notification Service (iOS)
- Canais personalizados por tipo de notificação

### Armazenamento Local
- AsyncStorage para dados do usuário
- Cache de tarefas offline
- Sincronização automática

## 🔄 Estado Atual

### ✅ Implementado
- [x] Estrutura completa do projeto
- [x] Sistema de autenticação
- [x] Backend com APIs funcionais
- [x] Versão web completa e responsiva
- [x] App mobile React Native
- [x] Sistema de créditos e planos
- [x] Interface com logo Nebula
- [x] Notificações push
- [x] Documentação completa

### 🔄 Em Desenvolvimento
- [ ] Integração real com gateway de pagamento
- [ ] Deploy em produção
- [ ] Testes automatizados
- [ ] CI/CD pipeline

## 🚀 Próximos Passos

1. **Integração de Pagamentos**: Stripe/PayPal para compra de planos
2. **Deploy**: Configurar servidores de produção
3. **App Stores**: Publicar nas lojas Android e iOS
4. **Monitoramento**: Analytics e crash reporting
5. **Testes**: Suíte completa de testes automatizados

## 📞 Suporte

Para dúvidas ou suporte:
- 📧 Email: suporte@nebula.ai
- 💬 Chat: Disponível no app
- 📱 WhatsApp: +55 11 99999-9999

---

**Nebula AI** - Seu assistente inteligente para tarefas complexas 🌌 