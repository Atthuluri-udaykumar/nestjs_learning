import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

    constructor(private usersService: UsersService) {}

    @Get()
    getUsers() {
        // Implementation for getting users
        return this.usersService.findAll();
    }

    @Get(':id')
    getUserById(@Param('id') id: string) {
        // Implementation for getting a user by ID
        return this.usersService.findOne(Number(id));
    }

    @Post()
    createUser(@Body() body: any) {
        // Implementation for creating a new user
        return this.usersService.create(body);
    }

    @Patch(':id')
    updateUser(@Param('id') id: string, @Body() body: any) {
        // Implementation for updating a user
        return this.usersService.update(Number(id), body);
    }   

    @Get('search')
    searchUserByName(@Query('name') name: string) {
        // Implementation for searching a user by name
        return this.usersService.searchByName(name);
    }
}
