import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getBooks(userId: number) {
    const user = await this.prisma.user.findUnique(
      {
      where: { id: userId },
      select: {
        books: true
      }
    }
  )

    if (!user) {
      throw new NotFoundException(`Пользователь с id ${userId} не найден`)
    }

    return user.books 
  }

  async addBook(userId: number, bookId: number) {
    const book = await this.prisma.book.findUnique({
      where: { id: bookId }
    })

    if (!book) {
      throw new NotFoundException(`Книга с id ${bookId} не найдена`)
    }

    await this.prisma.user.update({
      where: { id: userId },
      data: {
        books: {
          connect: { id: bookId }
        }
      }
    })
    return {
      detail: 'Книга успешно добавлена',
    }
  }

  async deleteBook(userId: number, bookId: number) {
    await this.prisma.user.update(
      {
        where: { id: userId },
        data: {
          books: {
            disconnect: { id: bookId }
        }
      }
    }
  )
    return {
      detail: 'Книга успешно удалена',
    }
  }
}
