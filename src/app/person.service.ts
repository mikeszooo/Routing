import { Injectable } from '@angular/core';
import { Person } from './person';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private storageKey = 'persons';

  private readAll(): Person[] {
    const json = localStorage.getItem(this.storageKey);
    if (!json) {
      return [];
    }
    try {
      return JSON.parse(json) as Person[];
    } catch {
      return [];
    }
  }

  private saveAll(people: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(people));
  }

  getAll(): Person[] {
    return this.readAll();
  }

  getByIndex(index: number): Person | undefined {
    const all = this.readAll();
    if (index < 0 || index >= all.length) {
      return undefined;
    }
    return all[index];
  }

  add(person: Person): void {
    const all = this.readAll();
    all.push(person);
    this.saveAll(all);
  }

  remove(index: number): void {
    const all = this.readAll();
    if (index < 0 || index >= all.length) {
      return;
    }
    all.splice(index, 1);
    this.saveAll(all);
  }
}
