import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { CreateBookDto } from './dto/create-book.dto'
import { UpdateBookDto } from './dto/update-book.dto'
import { BookStatus } from '@prisma/client'

@Injectable()
export class BooksService {
    constructor(private readonly prisma: PrismaService) {}

    async create(createBookDto: CreateBookDto) {
        return this.prisma.book.create(
            {
            data: {
                cover: createBookDto.cover,
                title: createBookDto.title,
                author: createBookDto.author,
                status: createBookDto.status ?? 'DESIRED'
            }
        }
    )
    }

    async getAll(title?: string, status?: BookStatus) {
        return this.prisma.book.findMany({
                where: { 
                    title: title 
                    ? { contains: title } 
                    : undefined, 
                
                status: status || undefined
            }
        })
    }

    async findById(id: number) {
        const book = await this.prisma.book.findUnique({
            where: { id },
        })
        if (!book) {
            throw new NotFoundException(`Книга с id ${id} не найдена`)
        }
        return book
    }

    async update(id: number, updateBookDto: UpdateBookDto) {
        await this.findById(id)

        return this.prisma.book.update({
            where: { id },
            data: updateBookDto
        })
    }

    async delete(id: number) {
        await this.findById(id)

        return this.prisma.book.delete({
            where: { id }
        })
    }
}
