import { Module } from '@nestjs/common'
import { PrismaModule } from '../prisma/prisma.module'
import { BooksModule } from './books/books.module'
import { AuthModule } from './auth/auth.module'

@Module({
  imports: [PrismaModule, BooksModule, AuthModule],
})
export class AppModule {}
