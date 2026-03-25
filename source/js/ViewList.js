class ViewList {

    constructor(tasksSelector = 'tasks') {
        this.tasksContainer = document.getElementById(tasksSelector);
    }

    vievTask = (task) => {
        return `<div class="task" data-id="${task.id}">
                <div class="status_block">
                    <input type="checkbox" name="status" ${task.done? 'checked' : ''}>
                </div>
                <div class="description_block">
                    <p class="text">
                        ${task.text.trim()}
                    </p>
                </div>
                <div class="tools">
                    <div class="edit"></div>
                    <div class="delete"></div>
                </div>
            </div>`;
    }

    deleteTask = (taskId) => {
        this.tasksContainer.querySelector(`[data-id="${taskId}"]`).remove();
    }
    
    renderTask = (html_task) => {
        this.tasksContainer.innerHTML += html_task;
    }

    renderEditTask = (taskId) => {
        const task = document.querySelector(`[data-id="${taskId}"]`);
        const text = task.querySelector('.text');
        const value_text = text.textContent.trim();
        const height = text.scrollHeight;
        text.remove();
        const description_block = task.querySelector(`.description_block`);
        description_block.innerHTML = `<textarea name='list' class="text">${value_text}</textarea>`;
        
        const textarea = task.querySelector('.text');
        textarea.style.height = height + 'px';
        textarea.style.height = textarea.scrollHeight + 'px';
        
        textarea.addEventListener('input', () => {
            textarea.style.height = height + 'px'; 
            textarea.style.height = textarea.scrollHeight + 'px';
        });
        const tools = task.querySelector(`.tools`);
        tools.querySelector('.delete').remove();
        tools.querySelector('.edit').remove();
        tools.innerHTML = `<div class="save"></div>`;
    }

    renderSaveTask = (taskId) => {
        const task = document.querySelector(`[data-id="${taskId}"]`);
        const text = task.querySelector('.text');
        const valueText = text.value.trim();
        text.remove();
        const description_block = task.querySelector(`.description_block`);
        description_block.innerHTML = `<p class="text">${valueText}</p>`;
        const tools = task.querySelector(`.tools`);
        tools.querySelector('.save').remove();
        tools.innerHTML = `<div class="edit"></div>\n<div class="delete"></div>`;
        const stutus = task.querySelector('input[type="checkbox"]').checked;
        return {taskId, valueText, stutus};
    }

}