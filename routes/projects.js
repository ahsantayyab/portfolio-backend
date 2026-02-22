const express = require('express');
const router  = express.Router();
const Project = require('../models/Project');

router.post('/seed', async (req, res) => {
  try {
    await Project.deleteMany({});
    const projects = [
      {
        title: 'Vehicle Re-identification and Crime Detection',
        description: 'AI-powered vehicle re-identification and crime detection system for smart city surveillance. Tracks and matches vehicles across multiple camera views for criminal activity detection.',
        year: '2025', category: 'Research', status: 'Ongoing', featured: true,
        tags: ['Computer Vision', 'Deep Learning', 'OpenCV', 'PyTorch', 'Smart City']
      },
      {
        title: 'YouTube Video RAG System',
        description: 'Combines NLP and retrieval-based learning to understand and answer questions about YouTube videos using RAG architecture.',
        year: '2025', category: 'AI/ML', status: 'Completed', featured: true,
        tags: ['RAG', 'NLP', 'Hugging Face', 'Embeddings', 'LLM']
      },
      {
        title: 'Facial Emotion Recognition',
        description: 'Real-time facial emotion recognition system built with OpenCV and DeepFace to detect and classify human emotions.',
        year: '2025', category: 'AI/ML', status: 'Completed', featured: true,
        tags: ['OpenCV', 'DeepFace', 'Computer Vision', 'Python']
      },
      {
        title: 'Human Face Detection',
        description: 'AI-based crowd counting system using Haar Cascade classifier to detect and count human faces via camera feed.',
        year: '2025', category: 'AI/ML', status: 'Completed', featured: false,
        tags: ['Haar Cascade', 'OpenCV', 'Python', 'Computer Vision']
      },
      {
        title: 'FMart Korea Website',
        description: 'Dynamic e-commerce platform for delivering 100% halal food products in South Korea, supporting groceries, meat, snacks, and beverages.',
        year: '2025', category: 'Web', status: 'Ongoing', featured: true,
        tags: ['React', 'E-commerce', 'Web Development']
      },
      {
        title: 'Home Automation System',
        description: 'IoT-based smart home system with person detection, gas detection, and automatic light/fan control using Blynk.',
        year: '2024', category: 'IoT', status: 'Completed', featured: false,
        tags: ['Arduino', 'IoT', 'Blynk', 'Sensors']
      },
      {
        title: 'Cat & Dog Detection',
        description: 'Image classification project for learning CNN fundamentals by classifying cats and dogs.',
        year: '2023', category: 'AI/ML', status: 'Completed', featured: false,
        tags: ['CNN', 'Keras', 'TensorFlow', 'Image Classification']
      },
      {
        title: 'Traffic Lights IoT System',
        description: 'Simple IoT-based traffic light simulation project using Arduino.',
        year: '2023', category: 'IoT', status: 'Completed', featured: false,
        tags: ['Arduino', 'IoT', 'Electronics']
      }
    ];
    await Project.insertMany(projects);
    res.json({ success: true, message: `${projects.length} projects seeded!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'All' ? { category } : {};
    const projects = await Project.find(filter).sort({ featured: -1, year: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
