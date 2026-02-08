let tasks: string[] = [];

function addTask(task: string): number {
    tasks.push(task);
    console.log(task + " added");
    return tasks.length;
}

function listAllTasks(): void {
    tasks.forEach(task => console.log(task));
}

function deleteTask(task: string): number {
    const index = tasks.indexOf(task);
    if (index !== -1) {
        tasks.splice(index, 1);
        console.log(task + " deleted");
    }
    return tasks.length;
}

interface TaskManager {
    tasks: string[];
    addTask(task: string): number;
    listAllTasks(): void;
    deleteTask(task: string): number;
}

class TaskList implements TaskManager {
    tasks: string[] = [];

    addTask(task: string): number {
        this.tasks.push(task);
        console.log(task + " added");
        return this.tasks.length;
    }

    listAllTasks(): void {
        this.tasks.forEach(task => console.log(task));
    }

    deleteTask(task: string): number {
        const index = this.tasks.indexOf(task);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            console.log(task + " deleted");
        }
        return this.tasks.length;
    }
}
