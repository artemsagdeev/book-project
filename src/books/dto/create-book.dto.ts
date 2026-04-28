import { IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'

export enum BookStatusDto {
  WANTED = 'DESIRED',
  READING = 'READING',
  READ = 'READ',
  LATER = 'LATER'
}

export class CreateBookDto {
  
  @IsString()
  @MinLength(10)
  @MaxLength(250)
  cover: string

  @IsString()
  @MinLength(15)
  @MaxLength(250)
  title: string

  @IsString()
  @MinLength(5)
  @MaxLength(250)
  author: string

  @IsOptional()
  @IsEnum(BookStatusDto)
  status?: BookStatusDto
}