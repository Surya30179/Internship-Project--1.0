require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/projects', async (req, res) => {
  try {
    // Placeholder data until MongoDB is connected and populated
    const projects = [
      {
        _id: '1',
        title: 'Enterprise Employee Management System',
        description: 'A full-stack application for managing employee records, attendance, and leave requests. Built with React and Spring Boot.',
        techStack: ['React', 'Spring Boot', 'MySQL', 'JWT'],
        githubLink: '#',
        liveLink: '#'
      },
      {
        _id: '2',
        title: 'Hostel Outing Management System',
        description: 'A multi-branch platform for handling student outing requests with a hierarchical approval workflow.',
        techStack: ['Python', 'Flask', 'React', 'PostgreSQL'],
        githubLink: '#',
        liveLink: '#'
      }
    ];
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/experience', async (req, res) => {
  try {
    const experience = [
      {
        _id: '1',
        role: 'Computer Science and Engineering Student',
        company: 'RMK Engineering College',
        dates: '2023 - Present',
        description: 'Currently pursuing my B.E. in CSE. Exploring advanced data structures, web development, and participating in hackathons to refine my technical skills.'
      },
      {
        _id: '2',
        role: 'Full Stack Development Learner',
        company: 'Self-Taught',
        dates: '2024 - Present',
        description: 'Building end-to-end MERN stack applications, API integrations, and scalable architectures for internship preparation.'
      }
    ];
    res.json(experience);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
