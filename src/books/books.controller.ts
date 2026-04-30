import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { BooksService } from './books.service'
import { CreateBookDto } from './dto/create-book.dto'
import { UpdateBookDto } from './dto/update-book.dto'
import { BookStatus } from '@prisma/client'
import { ParseEnumPipe } from '@nestjs/common'
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

        @UseGuards(JwtAuthGuard)
        @Post()
        create(@Body() createBookDto: CreateBookDto) {
            return this.booksService.create(createBookDto)
        }

        @UseGuards(JwtAuthGuard)
        @Get()
        getAll(
            @Query("title") title?: string, 
            @Query("status", new ParseEnumPipe(BookStatus, { optional: true })) 
            status?: BookStatus) {
            return this.booksService.getAll(title, status)
        }

        @UseGuards(JwtAuthGuard)
        @Get(':id')
        findById(@Param("id", ParseIntPipe) id: number) {
            return this.booksService.findById(id)
        }

        @UseGuards(JwtAuthGuard)
        @Patch(':id')
        update(
            @Param('id', ParseIntPipe) id: number, 
            @Body() updateBookDto: UpdateBookDto) {
            return this.booksService.update(id, updateBookDto)
        }

        @UseGuards(JwtAuthGuard)
        @Delete(':id')
        delete(@Param('id', ParseIntPipe) id: number) {
            return this.booksService.delete(id)
        }
}

