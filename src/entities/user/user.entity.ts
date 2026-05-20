import { randomUUID } from 'node:crypto';

export class User {
  constructor(id: string, email: string, name: string, password: string) {
    this.id = id || randomUUID();
    this.email = email;
    this.name = name;
    this.password = password;
  }

  id: string;
  email: string;
  name: string;
  password: string;

  static create(email: string, name: string, password: string): User {
    return new User(randomUUID(), email, name, password);
  }
}
