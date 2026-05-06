import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async list(@Req() req: Request) {
    const user = req.user as { id: number };
    return this.tasksService.listForUser(user.id);
  }

  @Post()
  async create(@Req() req: Request, @Body() body: CreateTaskDto) {
    const user = req.user as { id: number };
    return this.tasksService.createForUser(user.id, body);
  }

  @Patch(':id')
  async update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateTaskDto,
  ) {
    const user = req.user as { id: number };
    return this.tasksService.updateForUser(user.id, id, body);
  }

  @Delete(':id')
  async remove(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    const user = req.user as { id: number };
    return this.tasksService.deleteForUser(user.id, id);
  }
}
