import { saveState, loadState } from './storage.js';
import { ToDo } from './todo.js';

const savedState = loadState();

let projects = savedState?.projects || [createProject('Default')];
let activeProjectId = savedState?.activeProjectId || projects[0].id;

if (!savedState) {
  persist();
}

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
  if (projects.length <= 1) return;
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

export function addTodoToProject(data) {
  const targetProject = projects.find(project => project.id === data.projectId);
  if (!targetProject) return null;

  const newTodo = new ToDo(
    data.title,
    data.description,
    data.dueDate,
    data.priority,
    data.notes,
  );
  targetProject.todos.push(newTodo);
  setActiveProject(targetProject.id);

  return newTodo;
}
