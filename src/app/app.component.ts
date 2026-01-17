import { Component } from "@angular/core";
import { Priorita, Stato } from "./task.model";
import { TaskService } from "./task.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent {
  title = "Gestione Attività (Legacy)";

  // Using var instead of let/const (old style)
  newTaskTitle = "";
  newTaskDesc = "";
  newTaskPriorita: Priorita = "media";
  tasks = [];

  // Variabili per la modifica
  editingTaskId = null;
  editTaskTitle = "";
  editTaskDesc = "";
  editTaskPriorita: Priorita = "media";

  // Filtro priorità
  filtroPriorita: Priorita | null = null;

  constructor(private taskService: TaskService) {
    this.refreshTasks();
  }

  // Poor method organization and naming
  refreshTasks() {
    if (this.filtroPriorita) {
      this.tasks = this.taskService.getTasksByPriority(this.filtroPriorita);
    } else {
      this.tasks = this.taskService.getTasks();
    }
  }

  // Filtra per priorità
  setFiltroPriorita(priorita: Priorita | null) {
    this.filtroPriorita = priorita;
    this.refreshTasks();
  }

  // Ottieni task per stato
  getTasksByStato(stato: Stato) {
    let tasksToFilter = this.filtroPriorita
      ? this.taskService.getTasksByPriority(this.filtroPriorita)
      : this.tasks;
    return tasksToFilter.filter((task) => task.stato === stato);
  }

  // No validation
  onAddTask() {
    if (this.newTaskTitle) {
      this.taskService.addTask(
        this.newTaskTitle,
        this.newTaskDesc,
        this.newTaskPriorita,
      );
      this.newTaskTitle = "";
      this.newTaskDesc = "";
      this.newTaskPriorita = "media";
      this.refreshTasks();
    }
  }

  // Inizia la modifica di una task
  startEdit(task) {
    this.editingTaskId = task.i;
    this.editTaskTitle = task.t;
    this.editTaskDesc = task.d;
    this.editTaskPriorita = task.priorita;
  }

  // Annulla la modifica
  cancelEdit() {
    this.editingTaskId = null;
    this.editTaskTitle = "";
    this.editTaskDesc = "";
    this.editTaskPriorita = "media";
  }

  // Salva la modifica
  saveEdit() {
    if (this.editTaskTitle) {
      this.taskService.updateTask(
        this.editingTaskId,
        this.editTaskTitle,
        this.editTaskDesc,
        this.editTaskPriorita,
      );
      this.cancelEdit();
      this.refreshTasks();
    }
  }

  // Cambia stato della task
  changeStato(taskId, nuovoStato: Stato) {
    this.taskService.changeStato(taskId, nuovoStato);
    this.refreshTasks();
  }

  // Inline logic that should be in service
  onToggle(taskId) {
    this.taskService.toggleTask(taskId);
    this.refreshTasks();
  }

  onDelete(taskId) {
    this.taskService.deleteTask(taskId);
    this.refreshTasks();
  }

  // Unused method
  getCompletedCount() {
    var count = 0;
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].c) {
        count++;
      }
    }
    return count;
  }

  // Metodi helper per il template
  getPrioritaClass(priorita: Priorita): string {
    return "priorita-" + priorita;
  }
}
