import './styles/main.css';

import {
  setActiveProject,
  addProject,
  getProjects,
  getActiveProject,
  renameProject,
  deleteProject,
  addTodoToProject,
} from './projectManager.js';

import {
  renderProjectSelect,
  openTodoModal,
  closeTodoModal,
  renderApp,
  openProjectModal,
  closeProjectModal,
} from './dom.js';

const todoForm = document.querySelector('#todo-form');
const todoDialog = document.querySelector('#todo-dialog');
const cancelTodoBtn = document.querySelector('#cancel-todo-btn');
const newToDoBtn = document.querySelector('#new-todo-btn');
const newProjectBtn = document.querySelector('#new-project-btn');
const projectList = document.querySelector('#project-list');
const projectDetail = document.querySelector('#project-detail');
const cancelProjectBtn = document.querySelector('#cancel-project-btn');
const projectForm = document.querySelector('#project-form');
const projectDialog = document.querySelector('#project-dialog');

function handleTodoSubmit(e) {
  e.preventDefault();

  const todoData = Object.fromEntries(new FormData(e.target));
  todoData.title = todoData.title.trim();
  todoData.description = todoData.description.trim();
  todoData.notes = todoData.notes.trim();

  addTodoToProject(todoData);

  closeTodoModal();
  renderApp();
}

function handleProjectSubmit(e) {
  e.preventDefault();

  const projectName = new FormData(e.target).get('name').trim();

  if (!projectName) return;

  addProject(projectName);

  closeProjectModal();
  renderApp();
}

todoForm.addEventListener('submit', handleTodoSubmit);
todoDialog.addEventListener('close', closeTodoModal);
cancelTodoBtn.addEventListener('click', closeTodoModal);
newToDoBtn.addEventListener('click', openTodoModal);
projectForm.addEventListener('submit', handleProjectSubmit);
projectDialog.addEventListener('close', closeProjectModal);
cancelProjectBtn.addEventListener('click', closeProjectModal);
newProjectBtn.addEventListener('click', openProjectModal);

renderApp();
