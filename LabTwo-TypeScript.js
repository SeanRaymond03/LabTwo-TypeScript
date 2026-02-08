var tasks = [];
function addTask(task) {
    tasks.push(task);
    console.log(task + " added");
    return tasks.length;
}
function listAllTasks() {
    tasks.forEach(function (task) { return console.log(task); });
}
function deleteTask(task) {
    var index = tasks.indexOf(task);
    if (index !== -1) {
        tasks.splice(index, 1);
        console.log(task + " deleted");
    }
    return tasks.length;
}
var TaskList = /** @class */ (function () {
    function TaskList() {
        this.tasks = [];
    }
    TaskList.prototype.addTask = function (task) {
        this.tasks.push(task);
        console.log(task + " added");
        return this.tasks.length;
    };
    TaskList.prototype.listAllTasks = function () {
        this.tasks.forEach(function (task) { return console.log(task); });
    };
    TaskList.prototype.deleteTask = function (task) {
        var index = this.tasks.indexOf(task);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            console.log(task + " deleted");
        }
        return this.tasks.length;
    };
    return TaskList;
}());
