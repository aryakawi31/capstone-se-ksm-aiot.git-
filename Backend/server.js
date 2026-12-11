import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();
const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Mengizinkan akses dari frontend
app.use(express.json()); // Membaca req.body dalam format JSON

// 1. READ: Mengambil semua tugas
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: 'asc' }
    });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data', error: error.message });
  }
});

// 2. CREATE: Menambah tugas baru
app.post('/api/tasks', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Judul tugas tidak boleh kosong!' });
    }

    const newTask = await prisma.task.create({
      data: { title }
    });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: 'Gagal menambah tugas', error: error.message });
  }
});

// 3. UPDATE: Mengubah judul atau status selesai (isDone)
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, isDone } = req.body;

    const updatedTask = await prisma.task.update({
      where: { id: Number(id) },
      data: {
        ...(title !== undefined && { title }),
        ...(isDone !== undefined && { isDone })
      }
    });
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Gagal memperbarui tugas', error: error.message });
  }
});

// 4. DELETE: Menghapus tugas
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({
      where: { id: Number(id) }
    });
    res.status(200).json({ message: 'Tugas berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal menghapus tugas', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});