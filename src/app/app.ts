import { Component, signal } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {MatListModule, MatSelectionList} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatListModule,
    MatIconModule,
    MatDividerModule,
    MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  taskInput: string = '';

  tasks: string[] = [];


  get filteredTasks(): string[] {
     const query = this.taskInput.trim().toLowerCase();
     if (!query) return this.tasks;

     return this.tasks.filter(t => 
      t.toLowerCase().includes(query)
     );
  }

  get canAdd(): boolean {
    const task = this.taskInput.trim().toLowerCase();
    if(!task) return false;

    return !this.tasks.some( t => t.toLowerCase() === task);
  }

  addTask(): void {
    if(!this.canAdd) return;
    const newTask = this.taskInput.trim();
    this.tasks = [...this.tasks, newTask];
    this.taskInput = '';
  }

  deleteSelectedTask(list: MatSelectionList): void {
    const selected = list.selectedOptions.selected.map(o => o.value as string);
    this.tasks = this.tasks.filter(t => !selected.includes(t));
    list.deselectAll();
  }

}
