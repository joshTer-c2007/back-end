import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Ruta base para comprobar que el servidor funciona
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

// Nueva ruta para obtener todos los usuarios de la base de datos
app.get('/api/usuarios', async (req, res) => {
  try {
    const todosLosUsuarios = await prisma.usuarios.findMany();
    res.json(todosLosUsuarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Hubo un problema al consultar la base de datos" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});