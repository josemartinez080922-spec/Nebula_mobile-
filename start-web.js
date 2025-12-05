const express = require('express');
const path = require('path');
const app = express();

// Servir arquivos estáticos do build do React
app.use(express.static(path.join(__dirname, 'web/dist')));

// Rota catch-all para SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'web/dist/index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Servidor web rodando na porta ${PORT}`);
  console.log(`📱 Acesse: http://localhost:${PORT}`);
  console.log(`🔗 Ou: http://0.0.0.0:${PORT}`);
});