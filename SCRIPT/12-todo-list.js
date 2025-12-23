const todoList = [{
  name:'make dinner', 
  dueDate: '2022-12-22'
  }, {
  name: 'wash dishes',
  dueDate: '2022-12-22'
}];

renderTodoList();

function renderTodoList() {

  let todoListHTML = '';

  todoList.forEach((todoObject, index) => {
      const { name, dueDate} = todoObject;
      const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button onclick="
          todoList.splice(${index}, 1);
          renderTodoList();
        " class="delete-todo-button js-delete-todo-button">delete</button> 
      `;

      todoListHTML += html;
    });

  for (let i = 0; i < todoList.length; i++) {
    
  }
  console.log(todoListHTML);

    
  document.querySelector('.js-todo-list')
  .innerHTML = todoListHTML;
  
}

document.querySelector('.js-add-todo-button')
.addEventListener('click', () => {
  addTodo();
})

  function addTodo () {
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;

    const dateinputElement = document.querySelector('.js-date-input');
    const dueDate = dateinputElement.value;
    
    /*todoList.push({name: name, dueDate: dueDate});*/
    todoList.push({name, dueDate});
    console.log(todoList);

    inputElement.value = '';

    renderTodoList();
  }


