import {
  getActiveProject,
  getProjects,
  deleteTodo,
  getExpandedTodoId,
  toggleTodoDetails,
  cycleTodoPriority,
} from './projectManager.js';

import { format, parseISO, differenceInCalendarDays, isValid } from 'date-fns';

export function renderProjectSelect() {
  const projectSelect = document.querySelector('#project-select');
  const projects = getProjects();
  const activeProject = getActiveProject();

  projectSelect.replaceChildren();

  projects.forEach((project) => {
    const option = document.createElement('option');
    option.value = project.id;
    option.textContent = project.name;

    if (project.id === activeProject?.id) {
      option.selected = true;
    }

    projectSelect.appendChild(option);
  });
}

export function openTodoModal() {
  const todoDialog = document.querySelector('#todo-dialog');
  renderProjectSelect();
  todoDialog.showModal();
}

export function closeTodoModal() {
  const todoDialog = document.querySelector('#todo-dialog');
  const todoForm = document.querySelector('#todo-form');
  todoForm.reset();
  todoDialog.close();
}

function renderProjectList() {
  const projectList = document.querySelector('#project-list');
  const projects = getProjects();
  const activeProject = getActiveProject();

  projectList.replaceChildren();

  projects.forEach((project) => {
    const isActive = project.id === activeProject?.id;
    const openTodos = project.todos.filter((todo) => !todo.isComplete);

    const listElement = document.createElement('li');
    listElement.dataset.id = project.id;
    if (isActive) {
      listElement.classList.add('active-project');
    }

    const projectRow = document.createElement('div');
    projectRow.classList.add('project-row');

    const projectBtn = document.createElement('button');
    projectBtn.type = 'button';
    projectBtn.classList.add('project-select-btn');

    const nameSpan = document.createElement('span');
    nameSpan.classList.add('project-name');
    nameSpan.textContent = project.name;

    const countSpan = document.createElement('span');
    countSpan.classList.add('project-todo-count');
    countSpan.textContent = openTodos.length;

    projectBtn.append(nameSpan, countSpan);
    projectRow.append(projectBtn);

    if (projects.length > 1) {
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.classList.add('icon-btn', 'btn-danger', 'project-delete-btn');
      deleteBtn.textContent = 'X';
      projectRow.appendChild(deleteBtn);
    }

    listElement.appendChild(projectRow);

    if (isActive && project.todos.length > 0) {
      const subTodoList = document.createElement('ul');
      subTodoList.classList.add('sidebar-todo-list');

      openTodos.forEach((todo) => {
        const todoItem = document.createElement('li');
        todoItem.classList.add('sidebar-todo-item');

        const todoBtn = document.createElement('button');
        todoBtn.type = 'button';
        todoBtn.classList.add('sidebar-todo-btn');
        todoBtn.dataset.todoId = todo.id;
        todoBtn.textContent = todo.title;

        todoItem.appendChild(todoBtn);
        subTodoList.appendChild(todoItem);
      });

      listElement.appendChild(subTodoList);
    }

    projectList.appendChild(listElement);
  });
}

function createTodoItem(todo, expandedTodoId, showQuickDelete = false) {
  const isExpanded = todo.id === expandedTodoId;
  const priorityLabel = (todo.priority || 'medium').toLowerCase();
  const priorityClass = `priority-${priorityLabel}`;

  const todoItem = document.createElement('li');
  todoItem.classList.add('todo-item');
  todoItem.dataset.todoId = todo.id;
  if (todo.isComplete) todoItem.classList.add('completed');

  const summaryRow = document.createElement('div');
  summaryRow.classList.add('todo-summary-row');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('todo-complete-checkbox');
  checkbox.checked = Boolean(todo.isComplete);

  const prioDot = document.createElement('span');
  prioDot.classList.add('priority-dot', priorityClass);
  prioDot.title = `Priority: ${priorityLabel}`;

  const titleBtn = document.createElement('button');
  titleBtn.type = 'button';
  titleBtn.classList.add('todo-title-btn');
  titleBtn.textContent = todo.title;

  const metaRight = document.createElement('div');
  metaRight.classList.add('todo-row-meta');

  const dueDateSpan = document.createElement('span');
  dueDateSpan.classList.add(
    'todo-due-date',
    getDueDateStatusClass(todo.dueDate, todo.isComplete)
  );
  dueDateSpan.textContent = formatDueDate(todo.dueDate);

  metaRight.append(dueDateSpan);

  if (showQuickDelete) {
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.classList.add(
      'icon-btn',
      'btn-danger',
      'detail-delete-btn',
      'todo-quick-delete-btn'
    );
    deleteBtn.title = 'Delete completed task';
    deleteBtn.textContent = 'X';
    metaRight.append(deleteBtn);
  }

  summaryRow.append(checkbox, prioDot, titleBtn, metaRight);
  todoItem.append(summaryRow);

  if (isExpanded) {
    const detailCard = createTodoDetailCard(todo, priorityClass);
    todoItem.append(detailCard);
  }

  return todoItem;
}

function renderProjectDetails() {
  const detailContainer = document.querySelector('#project-detail');
  const activeProject = getActiveProject();
  const expandedTodoId = getExpandedTodoId();

  detailContainer.replaceChildren();

  if (!activeProject) return;

  const projectCard = document.createElement('section');
  projectCard.classList.add('project-card');
  projectCard.dataset.projectId = activeProject.id;

  const header = document.createElement('header');
  header.classList.add('project-card-header');

  const title = document.createElement('h2');
  title.classList.add('project-card-title');
  title.title = 'Double-click to rename project';
  title.textContent = activeProject.name;

  const newTodoBtn = document.createElement('button');
  newTodoBtn.type = 'button';
  newTodoBtn.classList.add('btn', 'btn-primary', 'new-todo-btn');
  newTodoBtn.textContent = '+ Add new To-Do';

  header.append(title, newTodoBtn);
  projectCard.appendChild(header);

  const openTodos = activeProject.todos.filter((todo) => !todo.isComplete);
  const completedTodos = activeProject.todos.filter((todo) => todo.isComplete);

  if (openTodos.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.classList.add('empty-state');
    emptyMsg.textContent =
      completedTodos.length > 0
        ? 'All tasks in this project are completed!'
        : 'No tasks in this project yet.';
    projectCard.append(emptyMsg);
  } else {
    const todoList = document.createElement('ul');
    todoList.classList.add('todo-list');

    openTodos.forEach((todo) => {
      todoList.append(createTodoItem(todo, expandedTodoId, false));
    });

    projectCard.append(todoList);
  }

  if (completedTodos.length > 0) {
    const completedSection = document.createElement('details');
    completedSection.classList.add('completed-todos-section');
    completedSection.open = true;

    const summary = document.createElement('summary');
    summary.classList.add('completed-todos-summary');
    summary.textContent = `Completed (${completedTodos.length})`;

    const completedList = document.createElement('ul');
    completedList.classList.add('todo-list', 'completed-todo-list');

    completedTodos.forEach((todo) => {
      completedList.append(createTodoItem(todo, expandedTodoId, true));
    });

    completedSection.append(summary, completedList);
    projectCard.append(completedSection);
  }

  detailContainer.append(projectCard);
}

function createTodoDetailCard(todo, priorityClass) {
  const card = document.createElement('div');
  card.classList.add('todo-detail-card');

  const topBar = document.createElement('div');
  topBar.classList.add('detail-top-bar');

  const detailTitle = document.createElement('h3');
  detailTitle.textContent = todo.title;

  const prioBtn = document.createElement('button');
  prioBtn.type = 'button';
  prioBtn.classList.add('detail-prio-btn', priorityClass);
  prioBtn.title = 'Click to cycle priority';
  prioBtn.textContent = (todo.priority || 'medium').toUpperCase();

  topBar.append(detailTitle, prioBtn);

  const midRow = document.createElement('div');
  midRow.classList.add('detail-mid-row');

  const descBlock = document.createElement('div');
  descBlock.classList.add('detail-description');
  const descLabel = document.createElement('strong');
  descLabel.textContent = 'Description';
  const descText = document.createElement('p');
  descText.textContent = todo.description || 'No description provided.';
  descBlock.append(descLabel, descText);

  const dateBlock = document.createElement('div');
  dateBlock.classList.add('detail-duedate');
  const dateLabel = document.createElement('strong');
  dateLabel.textContent = 'Due Date';
  const dateText = document.createElement('p');
  dateText.textContent = formatDueDate(todo.dueDate);
  dateBlock.append(dateLabel, dateText);

  midRow.append(descBlock, dateBlock);

  const notesBlock = document.createElement('div');
  notesBlock.classList.add('detail-notes');
  const notesLabel = document.createElement('strong');
  notesLabel.textContent = 'Notes';
  const notesText = document.createElement('p');
  notesText.textContent = todo.notes || 'No notes.';
  notesBlock.append(notesLabel, notesText);

  const actionsBar = document.createElement('div');
  actionsBar.classList.add('detail-actions');

  const completeBtn = document.createElement('button');
  completeBtn.type = 'button';
  completeBtn.classList.add('btn', 'btn-secondary', 'detail-complete-btn');
  completeBtn.textContent = todo.isComplete
    ? 'Mark incomplete'
    : 'Complete Task';

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.classList.add('btn', 'btn-danger', 'detail-delete-btn');
  deleteBtn.textContent = 'Delete Task';

  actionsBar.append(completeBtn, deleteBtn);

  card.append(topBar, midRow, notesBlock, actionsBar);
  return card;
}

export function renderApp() {
  renderProjectList();
  renderProjectDetails();
}

export function openProjectModal() {
  const projectDialog = document.querySelector('#project-dialog');
  projectDialog.showModal();
}

export function closeProjectModal() {
  const projectDialog = document.querySelector('#project-dialog');
  const projectForm = document.querySelector('#project-form');
  projectForm.reset();
  projectDialog.close();
}

function formatDueDate(dateString) {
  if (!dateString) return 'No due date';

  const parsedDate = parseISO(dateString);
  if (!isValid(parsedDate)) return dateString;

  return format(parsedDate, 'dd.MM.yyyy');
}

function getDueDateStatusClass(dateString, isComplete) {
  if (!dateString || isComplete) return 'due-none';

  const parsedDate = parseISO(dateString);
  if (!isValid(parsedDate)) return 'due-none';

  const daysLeft = differenceInCalendarDays(parsedDate, new Date());

  if (daysLeft < 0) return 'due-overdue';
  if (daysLeft === 0) return 'due-today';
  if (daysLeft <= 3) return 'due-soon';
  return 'due-normal';
}
