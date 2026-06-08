const asyncHandler = require('express-async-handler');
const Project = require('../models/Project');

exports.getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

exports.createProject = asyncHandler(async (req, res) => {
  const { title, description, techStack, githubUrl, demoUrl, imageUrl } = req.body;
  const project = await Project.create({
    title,
    description,
    techStack,
    githubUrl,
    demoUrl,
    imageUrl,
  });
  res.status(201).json(project);
});

exports.updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  const updates = ['title', 'description', 'techStack', 'githubUrl', 'demoUrl', 'imageUrl'];
  updates.forEach((field) => {
    if (req.body[field] !== undefined) project[field] = req.body[field];
  });

  const updated = await project.save();
  res.json(updated);
});

exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  await project.deleteOne();
  res.json({ message: 'Project removed' });
});
