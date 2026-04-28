import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { BooksService } from './books.service'
import { CreateBookDto } from './dto/create-book.dto'
import { UpdateBookDto } from './dto/update-book.dto'

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

        @Post()
        create(
            @Body() createBookDto: CreateBookDto
        ) {
            return this.booksService.create(createBookDto)
        }

        @Get()
        getAll(
            @Query("title") title?: string, 
            @Query("status") status?: string
        ) {
            return this.booksService.getAll(title, status)
        }

        @Get(':id')
        findById(
            @Param("id", ParseIntPipe) id: number
        ) {
            return this.booksService.findById(id)
        }

        @Patch(':id')
        update(
            @Param('id', ParseIntPipe) id: number,
            @Body() updateBookDto: UpdateBookDto,
        ) {
            return this.booksService.update(id, updateBookDto);
        }

        @Delete(':id')
        delete(@Param('id', ParseIntPipe) id: number) {
            return this.booksService.delete(id)
        }
}

