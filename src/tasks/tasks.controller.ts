import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Patch, Post, Put } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { ITask } from './tasks.model';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskStatusDto } from './update-status.dto';
import { UpdateTaskDto } from './update-task.dto';
import { Task } from './task.entity';

@Controller('tasks')
export class TasksController {

    constructor(private readonly tasksService: TasksService) {}

    @Get()
    public findAll(): Promise<ITask[]> {
        return this.tasksService.findAll();
    }

    @Get("/:id")
    public async findOne(@Param("id") id: string): Promise<Task> {
        const task = await this.tasksService.findOne(id);

        if(!task) {
            throw new NotFoundException();
        }
        return task;
    }

    @Post()
    public create(@Body() data: CreateTaskDto): Promise<Task> {
        return this.tasksService.create(data);
    }

    @Patch("/:id/status")
    public updateStatus(
        @Param("id") id: string,
        @Body() statusDto: UpdateTaskStatusDto): ITask {
        
            return this.tasksService.updateStatus(id, statusDto);         
    }

    @Delete("/:id")
    @HttpCode(HttpStatus.NO_CONTENT)
    public delete(@Param("id") id: string): void {
        this.tasksService.deleteItem(id);
    }
}
