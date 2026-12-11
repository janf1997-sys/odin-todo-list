import { getActiveProject, getProjects } from './projectManager.js';

export function renderProjectSelect() {
  const projectSelect = document.querySelector('#project-select');
  const projects = getProjects();
  const activeProject = getActiveProject();

  projectSelect.replaceChildren();

  projects.forEach(project => {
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

  projects.forEach(project => {
    const isActive = project.id === activeProject?.id;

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
    projectBtn.textContent = project.name;

    projectRow.appendChild(projectBtn);

    if (projects.length > 1) {
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.classList.add('project-delete-btn');
      deleteBtn.textContent = 'X';
      projectRow.appendChild(deleteBtn);
    }

    listElement.appendChild(projectRow);

    if (isActive && project.todos.length > 0) {
      const subTodoList = document.createElement('ul');
      subTodoList.classList.add('sidebar-todo-list');

      project.todos.forEach(todo => {
        const todoItem = document.createElement('li');
        todoItem.classList.add('sidebar-todo-item');

        if (todo.isComplete) {
          todoItem.classList.add('completed');
        }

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

export function renderApp() {
  renderProjectList();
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
