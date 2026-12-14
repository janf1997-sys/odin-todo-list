import './styles/main.css';

import {
  setActiveProject,
  addProject,
  getProjects,
  getActiveProject,
  renameProject,
  deleteProject,
  addTodoToProject,
  toggleTodoDetails,
  cycleTodoPriority,
  deleteTodo,
  toggleTodoComplete,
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

function handleProjectListClick(e) {
  const listItem = e.target.closest('li[data-id]');
  if (!listItem) return;

  const projectId = listItem.dataset.id;

  const deleteBtn = e.target.closest('.project-delete-btn');
  if (deleteBtn) {
    deleteProject(projectId);
    renderApp();
    return;
  }

  const selectBtn = e.target.closest('.project-select-btn');
  if (selectBtn) {
    setActiveProject(projectId);
    renderApp();
  }
}

function handleProjectDetailClick(e) {
  const projectCard = e.target.closest('.project-card[data-project-id]');

  if (e.target.closest('.new-todo-btn')) {
    openTodoModal();
    return;
  }

  const todoItem = e.target.closest('.todo-item[data-todo-id]');
  if (!projectCard || !todoItem) return;

  const { projectId } = projectCard.dataset;
  const { todoId } = todoItem.dataset;

  if (e.target.closest('.todo-title-btn')) {
    toggleTodoDetails(todoId);
    renderApp();
    return;
  }

  if (
    e.target.closest('.todo-complete-checkbox') ||
    e.target.closest('.detail-complete-btn')
  ) {
    toggleTodoComplete(projectId, todoId);
    renderApp();
    return;
  }

  if (e.target.closest('.detail-prio-btn')) {
    cycleTodoPriority(projectId, todoId);
    renderApp();
    return;
  }

  if (e.target.closest('.detail-delete-btn')) {
    deleteTodo(projectId, todoId);
    renderApp();
  }
}

function handleProjectTitleDblClick(e) {
  const titleEl = e.target.closest('.project-card-title');
  const projectCard = e.target.closest('.project-card[data-project-id]');
  if (!titleEl || !projectCard) return;

  const { projectId } = projectCard.dataset;
  const currentName = titleEl.textContent;

  const input = document.createElement('input');
  input.type = 'text';
  input.classList.add('project-title-input');
  input.value = currentName;

  titleEl.replaceWith(input);
  input.focus();
  input.select();

  let isCommitting = false;

  function commitRename() {
    if (isCommitting) return;
    isCommitting = true;

    const trimmedName = input.value.trim();

    if (trimmedName && trimmedName !== currentName) {
      renameProject(projectId, trimmedName);
    }

    renderApp();
  }

  function cancelRename() {
    if (isCommitting) return;
    isCommitting = true;
    renderApp();
  }

  input.addEventListener('keydown', (keyEvent) => {
    if (keyEvent.key === 'Enter') {
      keyEvent.preventDefault();
      commitRename();
    } else if (keyEvent.key === 'Escape') {
      cancelRename();
    }
  });

  input.addEventListener('blur', commitRename);
}

todoForm.addEventListener('submit', handleTodoSubmit);
todoDialog.addEventListener('close', closeTodoModal);
cancelTodoBtn.addEventListener('click', closeTodoModal);
newToDoBtn.addEventListener('click', openTodoModal);
projectForm.addEventListener('submit', handleProjectSubmit);
projectDialog.addEventListener('close', closeProjectModal);
cancelProjectBtn.addEventListener('click', closeProjectModal);
newProjectBtn.addEventListener('click', openProjectModal);
projectList.addEventListener('click', handleProjectListClick);
projectDetail.addEventListener('click', handleProjectDetailClick);
projectDetail.addEventListener('dblclick', handleProjectTitleDblClick);

renderApp();
