<script>
    import { addTask as addTaskStore } from '../../stores/TaskStore.js';

    let task = '';

    function addTask() {
        addTaskStore(task);
        task = '';
    }
</script>

<input bind:value={task} placeholder="Add a task..." on:keydown={(e) => e.key === 'Enter' && addTask()} />
<div>
    <button type="button" class="add-task px-3 py-1 bg-green-600 text-white rounded" on:click={addTask} aria-label="Add task">Add</button>
</div>