const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

function formatPhoneNumber(raw) {
  const onlyDigits = raw.replace(/\D/g, "");

  if (onlyDigits.startsWith("55")) {
    return `+${onlyDigits}`;
  }

  return `+55${onlyDigits}`;
}

// Register

const createUser = async (req, res) => {
  try {
    const { username, email, password, phoneNumber } = req.body;

    if (!username || !email || !password || !phoneNumber) {
      return res
        .status(400)
        .json({ msg: "Por favor preencha todos os campos!" });
    }

    const formattedPhone = formatPhoneNumber(phoneNumber);

    // Verificações de existência
    const userExist = await User.findOne({ username });
    if (userExist) {
      return res.status(409).json({ msg: "Este usuário já existe." });
    }

    if (await User.findOne({ email })) {
      return res
        .status(409)
        .json({ msg: "Este email já está associado à outra conta." });
    }

    if (await User.findOne({ phoneNumber: formattedPhone })) {
      return res
        .status(409)
        .json({ msg: "Este número já está associado à outra conta." });
    }

    const newUser = new User({
      username,
      email,
      password,
      phoneNumber: formattedPhone,
    });

    await newUser.save();

    res.status(201).json({ msg: "Cadastro feito com sucesso!" });
  } catch (error) {
    console.error(error);

    if (error.name === "ValidationError") {
      // Extrai todas as mensagens de validação
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ errors: messages });
    }

    // Outros erros inesperados
    return res.status(500).json({ msg: "Erro no servidor." });
  }
};

// Login

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ msg: "E-mail ou senha inválidos." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "E-mail ou senha inválidos." });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({
      msg: "Login realizado com sucesso!",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ msg: "Erro no servidor." });
  }
};


module.exports = { createUser, loginUser };
