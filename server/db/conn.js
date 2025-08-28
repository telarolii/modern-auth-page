const mongoose = require("mongoose");
require("dotenv").config();

mongoose.set("strictQuery", true);

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado!");
  } catch (error) {
    console.log("Erro na conexão com MongoDB", err);
  }
}

module.exports = main;
