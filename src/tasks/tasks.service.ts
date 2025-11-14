import { Injectable, NotFoundException } from '@nestjs/common';
import { ITask, TaskStatus } from './tasks.model';
import { randomUUID } from 'crypto';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskStatusDto } from './update-status.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TasksService {
    
    constructor(
        @InjectRepository(Task)
        private readonly taskRepository: Repository<Task>
    ){}
    
    private tasks : ITask[]  = [];

    public findAll(): Promise<Task[]> {
        return this.taskRepository.find();
    }

    public findOne(id: string): Promise<Task | null> {
        return this.taskRepository.findOneBy({id});
    }

    public async create(createTaskDto: CreateTaskDto): Promise<Task> {
        return await this.taskRepository.save(createTaskDto);
    }

    public updateStatus(id: string, status: UpdateTaskStatusDto) {
        const taskToUpdate = this.tasks.find((task) => task.id === id);
        if(!taskToUpdate)
            throw new NotFoundException();

        taskToUpdate.status = status.status;
        return taskToUpdate;
    }

    public deleteItem(idToRemove: string) {
        this.taskRepository.delete(idToRemove);
    }
}
