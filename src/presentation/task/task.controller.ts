import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateTaskUseCase } from '../../application/task/use-cases/create-task.use-case';
import { UpdateTaskUseCase } from '../../application/task/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../application/task/use-cases/delete-task.use-case';
import { ToggleTaskStatusUseCase } from '../../application/task/use-cases/toggle-task-status.use-case';
import { GetTasksUseCase } from '../../application/task/use-cases/get-tasks.use-case';
import { CreateTaskRequestDto } from './dto/create-task.request.dto';
import { UpdateTaskRequestDto } from './dto/update-task.request.dto';
import { GetTasksQueryDto } from './dto/get-tasks-query.dto';
import { TaskResponseDto } from './dto/task.response.dto';

@ApiTags('tasks')
@Controller('tasks')
export class TaskController {
  constructor(
    private readonly createTask: CreateTaskUseCase,
    private readonly updateTask: UpdateTaskUseCase,
    private readonly deleteTask: DeleteTaskUseCase,
    private readonly toggleTaskStatus: ToggleTaskStatusUseCase,
    private readonly getTasks: GetTasksUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách task (hỗ trợ filter)' })
  @ApiOkResponse({ type: [TaskResponseDto] })
  async list(@Query() query: GetTasksQueryDto): Promise<TaskResponseDto[]> {
    const tasks = await this.getTasks.execute({ filter: query.filter });
    return tasks.map(TaskResponseDto.fromDomain);
  }

  @Post()
  @ApiOperation({ summary: 'Tạo task mới' })
  @ApiOkResponse({ status: 201, type: TaskResponseDto })
  async create(@Body() dto: CreateTaskRequestDto): Promise<TaskResponseDto> {
    const task = await this.createTask.execute(dto);
    return TaskResponseDto.fromDomain(task);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Cập nhật tiêu đề / mô tả task' })
  @ApiOkResponse({ type: TaskResponseDto })
  @ApiNotFoundResponse({ description: 'Task không tồn tại' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateTaskRequestDto,
  ): Promise<TaskResponseDto> {
    const task = await this.updateTask.execute(id, dto);
    return TaskResponseDto.fromDomain(task);
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Đánh dấu hoàn thành / chưa hoàn thành' })
  @ApiOkResponse({ type: TaskResponseDto })
  @ApiNotFoundResponse({ description: 'Task không tồn tại' })
  async toggle(@Param('id') id: string): Promise<TaskResponseDto> {
    const task = await this.toggleTaskStatus.execute(id);
    return TaskResponseDto.fromDomain(task);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Xóa mềm task' })
  @ApiNoContentResponse({ description: 'Xóa thành công' })
  @ApiNotFoundResponse({ description: 'Task không tồn tại' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteTask.execute(id);
  }
}
