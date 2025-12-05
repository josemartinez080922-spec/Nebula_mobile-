# 🚀 Guia de Instalação - Nebula AI

## 📋 Pré-requisitos

- **Node.js** 16+ (recomendado: 18+)
- **npm** ou **yarn**
- **Git**

### Para Mobile (opcional):
- **Android Studio** (para Android)
- **Xcode** (para iOS - apenas macOS)
- **React Native CLI**: `npm install -g @react-native-community/cli`

## 🛠️ Instalação Rápida

### 1. Clone o repositório
```bash
git clone https://github.com/josemartinez080922-spec/Nebula_mobile-.git
cd Nebula_mobile-
```

### 2. Instale todas as dependências
```bash
npm run install-all
```

### 3. Inicie o projeto completo
```bash
npm start
```

Isso irá iniciar:
- **Backend** na porta 5000
- **Frontend Web** na porta 3000

Acesse: http://localhost:3000

## 🔧 Instalação Manual

### Backend
```bash
cd backend
npm install
npm start
```
Servidor rodando em: http://localhost:5000

### Web
```bash
cd web
npm install
npm run build
cd ..
node start-web.js
```
Frontend rodando em: http://localhost:3000

### Mobile
```bash
cd mobile
npm install

# Para Android
npx react-native run-android

# Para iOS (apenas macOS)
npx react-native run-ios
```

## 🔐 Credenciais de Teste

- **Email**: demo@nebula.ai
- **Senha**: demo123
- **Plano**: Nebula (100 créditos)

## 🐛 Soluções para Problemas Comuns

### Erro: "react-native-async-storage"
```bash
cd mobile
npm uninstall react-native-async-storage
npm install @react-native-async-storage/async-storage
```

### Erro: MongoDB URI undefined
O projeto usa mock database por padrão. Não precisa configurar MongoDB.

### Erro: simple-server.js não encontrado
Use o comando da raiz do projeto:
```bash
node start-web.js
```

### Erro: Porta em uso
Mude as portas nos arquivos:
- Backend: `backend/src/server-demo.js` (linha do PORT)
- Web: `start-web.js` (linha do PORT)

## 📱 Configuração Mobile

### Android
1. Instale Android Studio
2. Configure SDK e emulador
3. Execute: `npx react-native run-android`

### iOS (macOS apenas)
1. Instale Xcode
2. Execute: `npx react-native run-ios`

## 🌐 URLs de Acesso

- **Web**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 📚 Scripts Disponíveis

```bash
npm start              # Inicia backend + web
npm run start-backend  # Apenas backend
npm run start-web      # Apenas web
npm run dev           # Modo desenvolvimento
npm run mobile        # Metro bundler para mobile
npm run install-all   # Instala todas as dependências
npm run build-web     # Build de produção do web
```

## 🆘 Suporte

Se encontrar problemas:
1. Verifique se Node.js 16+ está instalado
2. Delete `node_modules` e execute `npm install` novamente
3. Verifique se as portas 3000 e 5000 estão livres
4. Para mobile, verifique se o ambiente React Native está configurado

## 🔄 Atualizações

Para atualizar o projeto:
```bash
git pull origin main
npm run install-all
npm start
```