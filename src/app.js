require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const bookRoutes = require('./routes/books.route');
const uploadRoutes = require('./routes/upload.route');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/books', bookRoutes);
app.use('/upload', uploadRoutes);

// Middleware de gestion d'erreurs
app.use(errorMiddleware);

// Connexion à MongoDB et lancement du serveur
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connecté');
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => console.error('Erreur MongoDB:', err));
