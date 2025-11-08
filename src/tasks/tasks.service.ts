import { Injectable } from '@nestjs/common';
import { ITask } from './tasks.model';
import { randomUUID } from 'crypto';
import { CreateTaskDto } from './create-task.dto';

@Injectable()
export class TasksService {
    
    private tasks : ITask[]  = [];

    public findAll() {
        return this.tasks;
    }

    public findOne(id: string): ITask | undefined {
        return this.tasks.find((task) => task.id == id);
    }

    public save(createTaskDto: CreateTaskDto): ITask {
        const id = randomUUID();
        const newTask: ITask = {
            id: id,
            title: createTaskDto.title,
            description: createTaskDto.description,
            status: createTaskDto.status
        }

        this.tasks.push(newTask);
        
        return newTask;
    }
}
