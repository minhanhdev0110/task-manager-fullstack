import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

const allowedStatuses = ['todo', 'in_progress', 'done'] as const;

export class UpdateTaskDto {
  @IsString()
  @MinLength(1)
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsIn(allowedStatuses as unknown as string[])
  @IsOptional()
  status?: (typeof allowedStatuses)[number];
}

