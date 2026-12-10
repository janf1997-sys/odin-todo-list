import { saveState, loadState } from './storage.js';

const savedState = loadState();

let projects = saveState?.projects || createProject('Default');
let activeProjectId = savedState?.activeProjectId || projects[0].id;

function persist() {
  saveState({ projects, activeProjectId });
}

export function setActiveProject(id) {
  activeProjectId = id;
  persist();
}

function createProject(name) {
  return {
    id: crypto.randomUUID(),
    name: name,
    todos: [],
  };
}

export function addProject(name) {
  const newProject = createProject(name);
  projects.push(newProject);
  setActiveProject(newProject.id);
  return newProject;
}

export function deleteProject(id) {
  projects = projects.filter(project => project.id !== id);

  if (activeProjectId === id) {
    activeProjectId = projects[0].id;
  }

  persist();
}

export function getProjects() {
  return projects;
}

export function getActiveProject() {
  return projects.find(project => project.id === activeProjectId);
}

export function renameProject(id, newName) {
  const project = projects.find(p => p.id === id);
  if (!project || !newName.trim()) return;

  project.name = newName.trim();
  persist();
}
