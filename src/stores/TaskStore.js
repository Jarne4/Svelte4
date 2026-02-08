import { writable } from 'svelte/store';

export const tasks = writable([]);

export function addTask(text) {
    const trimmed = (text || '').trim();
    if (!trimmed) return;

    tasks.update(current => {
        return [...current, { id: Date.now(), title: trimmed, done: false }];
    });
}

export function completeTask(id) {
    tasks.update(current => current.map(t =>
        t.id === id ? { ...t, done: true } : t
    ));
}

export function deleteTask(id) {
    tasks.update(current => current.filter(t => t.id !== id));
}
