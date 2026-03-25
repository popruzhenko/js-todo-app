class ToDoList {
    constructor() {
        this.db = new db('list');
        this.list = document.querySelector('.list');
        this.viewController = new ViewList();
    }

    initList = () => {
        const tasks = this.db.getDb();

        const htmlTasks = tasks.map((item) => {
            return this.viewController.vievTask(item);
        })

        htmlTasks.map((htmlItem) => {
            this.viewController.renderTask(htmlItem);
        })

        const textarea = document.querySelector('#create_task');
        textarea.addEventListener('input', () => {
          textarea.style.height = 'auto';
          textarea.style.height = textarea.scrollHeight + 'px';
        });

        this.list.addEventListener('click', (e) => {
            const target = e.target;
            const taskId = target.closest('.task')?.dataset?.id;
            const input = document.getElementById('create_task');

            switch (true) {
                case target.closest('#add_button')?.id === 'add_button':
                    const task = new Task(input.value);
                    this.db.setItem(task);
                    const html = this.viewController.vievTask(task);
                    this.viewController.renderTask(html);
                    input.value = '';
                    input.style.height = 'auto';
                    break;

                case target.classList.contains('delete'):
                    this.db.deleteItem(taskId);
                    this.viewController.deleteTask(taskId);
                    break;

                case target.classList.contains('edit'):
                    this.viewController.renderEditTask(taskId);
                    break;

                case target.classList.contains('save'):
                    const editedTask = this.viewController.renderSaveTask(taskId);
                    this.db.updateItem(editedTask);
                    break;

                case target.type === 'checkbox':
                    const item = this.db.getItem(taskId);
                    item.done = target.checked;
                    this.db.updateItem(item);
                    break;

                case target.closest('#delete_all_button')?.id === 'delete_all_button':
                    this.db.clearDb();
                    const tasks = this.list.querySelector('.tasks');
                    tasks.innerHTML = '';
                    break;

                default:
                    break;
            }
        })
    }
}