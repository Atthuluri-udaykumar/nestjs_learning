import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' }
    ];

    findAll() {
        return this.users;
    }

    findOne(id: number) {
        return this.users.find(user => user.id === id);
    }

    create(user: { name: string; email: string }) {
        const newUser = { id: this.users.length + 1, ...user };
        this.users.push(newUser);
        return newUser;
    }

    update(id: number, user: { name?: string; email?: string }) {
        const existingUser = this.findOne(id);
        if (existingUser) {
            Object.assign(existingUser, user);
            return existingUser;
        }   
    }

    delete(id: number) {
        const index = this.users.findIndex(user => user.id === id);
        if (index !== -1) {
            const deletedUser = this.users.splice(index, 1);
            return deletedUser[0];
        }
    }

    searchByName(name: string) {
        return this.users.filter(user => user.name.toLowerCase().includes(name.toLowerCase()));
    }
}
