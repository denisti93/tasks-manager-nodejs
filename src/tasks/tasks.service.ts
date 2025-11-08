import { Injectable, NotFoundException } from '@nestjs/common';
import { ITask, TaskStatus } from './tasks.model';
import { randomUUID } from 'crypto';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskStatusDto } from './update-status.dto';

@Injectable()
export class TasksService {
    
    private tasks : ITask[]  = [];

    public findAll() {
        return this.tasks;
    }

    public findOne(id: string): ITask | undefined {
        return this.tasks.find((task) => task.id === id);
    }

    public save(createTaskDto: CreateTaskDto): ITask {
        const id = randomUUID();
        const newTask: ITask = {
            id: id,
            ...createTaskDto
        }

        this.tasks.push(newTask);
        return newTask;
    }

    public updateStatus(id: string, status: UpdateTaskStatusDto) {
        const taskToUpdate = this.tasks.find((task) => task.id === id);
        if(!taskToUpdate)
            throw new NotFoundException();

        taskToUpdate.status = status.status;
        return taskToUpdate;
    }

    public deleteItem(idToRemove: string) {
        this.tasks = this.tasks.filter((task) => task.id !== idToRemove);
    }
}
