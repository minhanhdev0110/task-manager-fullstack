import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

const allowedStatuses = ['todo', 'in_progress', 'done'] as const;

export class CreateTaskDto {
  @IsString()
  @MinLength(1)
  title!: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsIn(allowedStatuses as unknown as string[])
  status!: (typeof allowedStatuses)[number];
}

