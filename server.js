require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;

const app = express();
app.use(cors());
app.use(express.json());

// Configuración de Cloudinary
cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.CLOUD_API_KEY, 
  api_secret: process.env.CLOUD_API_SECRET 
});

const upload = multer({ dest: 'uploads/' });

// Ruta principal para probar
app.get('/', (req, res) => {
  res.send('Servidor de Yeison Estructuras Encendido');
});

// Ruta para subir los trabajos
app.post('/api/trabajos', upload.single('foto'), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    res.json({ url: result.secure_url });
  } catch (error) {
    res.status(500).json({ error: 'Error al subir foto' });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`¡EXITO! Servidor corriendo en el puerto ${PORT}`);
});