const express = require("express");
const os = require("os");

const app = express();
const PORT = 3000;

const hostname = os.hostname();

app.get('/', (req,res) => {
  res.json({
    message: `Olá! Eu sou a réplica ${hostname}`,
    hostname: hostname,
    timestamp: new Date().toISOString()
  })
})

//health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', replica: hostname });
});

app.listen(PORT, () => {
  console.log(`🚀 Réplica ${hostname} rodando na porta ${PORT}`);
});