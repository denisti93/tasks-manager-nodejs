import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Patch, Post, Put } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { ITask } from './tasks.model';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskStatusDto } from './update-status.dto';
import { UpdateTaskDto } from './update-task.dto';

@Controller('tasks')
export class TasksController {

    constructor(private readonly tasksService: TasksService) {}

    @Get()
    public findAll(): ITask[] {
        return this.tasksService.findAll();
    }

    @Get("/:id")
    public findOne(@Param("id") id: string): ITask {
        const task = this.tasksService.findOne(id);

        if(task) {
            return task;
        }
        throw new NotFoundException();
    }

    @Post()
    public create(@Body() data: CreateTaskDto): ITask {
        return this.tasksService.save(data);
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
