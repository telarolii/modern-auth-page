// Express
const app = require("./app");

// Dotenv
const dotenv = require("dotenv");
dotenv.config();

// Conexão do MongoDB
const connectDB = require("./db/conn");

// Configuração de Porta
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, async () => {
      console.log(`O servidor está rodando na porta: ${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao conectar no banco:", err);
  }
}

startServer();
