import { Injectable } from "@angular/core";
import { Priorita, Stato, Task } from "./task.model";

// Legacy service con funzionalità ampliate
@Injectable({
  providedIn: "root",
})
export class TaskService {
  private tasks = [];
  private KEY = "tasks";

  constructor() {
    this.loadTasks();
  }

  // Poor method naming and complex logic
  getTasks() {
    return this.tasks;
  }

  // Metodo per filtrare per priorità
  getTasksByPriority(priority: Priorita | null) {
    if (!priority) {
      return this.tasks;
    }
    return this.tasks.filter((task) => task.priorita === priority);
  }

  // Metodo per ottenere task per stato
  getTasksByStato(stato: Stato) {
    return this.tasks.filter((task) => task.stato === stato);
  }

  // No error handling
  addTask(title, description, priorita: Priorita = "media") {
    var newTask = new Task(
      Date.now(),
      title,
      description,
      false,
      priorita,
      "todo",
    );
    this.tasks.push(newTask);
    this.saveTasks();
  }

  // Metodo per modificare una task
  updateTask(id, title, description, priorita: Priorita) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].i == id) {
        this.tasks[i].t = title;
        this.tasks[i].d = description;
        this.tasks[i].priorita = priorita;
        break;
      }
    }
    this.saveTasks();
  }

  // Metodo per cambiare stato
  changeStato(id, nuovoStato: Stato) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].i == id) {
        this.tasks[i].stato = nuovoStato;
        this.tasks[i].c = nuovoStato === "completata";
        break;
      }
    }
    this.saveTasks();
  }

  // Inefficient implementation
  toggleTask(id) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].i == id) {
        this.tasks[i].c = !this.tasks[i].c;
        this.tasks[i].stato = this.tasks[i].c ? "completata" : "todo";
        break;
      }
    }
    this.saveTasks();
  }

  // Duplicated logic
  deleteTask(id) {
    var newTasks = [];
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].i != id) {
        newTasks.push(this.tasks[i]);
      }
    }
    this.tasks = newTasks;
    this.saveTasks();
  }

  // No error handling for localStorage
  private saveTasks() {
    localStorage.setItem(this.KEY, JSON.stringify(this.tasks));
  }

  private loadTasks() {
    var data = localStorage.getItem(this.KEY);
    if (data) {
      var parsed = JSON.parse(data);
      this.tasks = [];
      for (var i = 0; i < parsed.length; i++) {
        this.tasks.push(
          new Task(
            parsed[i].i,
            parsed[i].t,
            parsed[i].d,
            parsed[i].c,
            parsed[i].priorita || "media",
            parsed[i].stato || "todo",
          ),
        );
      }
    }
  }

  // Unused method
  clearAllTasks() {
    this.tasks = [];
    localStorage.removeItem(this.KEY);
  }
}
