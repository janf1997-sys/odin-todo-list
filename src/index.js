import './styles/main.css';

import {
  setActiveProject,
  addProject,
  getProjects,
  getActiveProject,
  renameProject,
  deleteProject,
} from './projectManager.js';

window.pm = {
  setActiveProject,
  addProject,
  getProjects,
  getActiveProject,
  renameProject,
  deleteProject,
};

const todoForm = document.querySelector('#todo-form');
const todoDialog = document.querySelector('#todo-dialog');

function handleTodoSubmit(e) {
  e.preventDefault();

  const todoData = Object.fromEntries(new FormData(e.target));
  todoData.title = todoData.title.trim();
  todoData.description = todoData.description.trim();
  todoData.notes = todoData.notes.trim();

  addTodoToProject(todoData);

  e.target.reset();
  todoDialog.close();
}
