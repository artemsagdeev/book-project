import { Module } from '@nestjs/common'
import { PrismaModule } from '../prisma/prisma.module'
import { BooksModule } from './books/books.module'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './users/users.module'

@Module({
  imports: [PrismaModule, BooksModule, AuthModule, UsersModule],
})
export class AppModule {}
