<script lang="ts">
  import TaskItem from './TaskItem.svelte';
  import { tasks, completeTask, deleteTask } from '../../stores/TaskStore.js';

  // use $tasks directly (Svelte auto-subscription)
  function markTaskComplete(event) {
    completeTask(event.detail.id);
  }

  function removeTask(id) {
    deleteTask(id);
  }
</script>

<div>
  <h2 class="text-xl font-bold mb-3">Mijn Taken</h2>

  {#if $tasks.length > 0}
    {#each $tasks as task}
      <div class="flex items-center justify-between mb-2">
        <TaskItem {...task} on:complete={markTaskComplete} />
        <button class="ml-2 px-2 py-1 bg-red-600 text-white rounded" on:click={() => removeTask(task.id)}>Delete</button>
      </div>
    {/each}
  {:else}
    <p>No tasks</p>
  {/if}
</div>
