import { Module } from '@nestjs/common'
import { BooksController } from './books.controller'
import { BooksService } from './books.service'
import { AuthModule } from '../auth/auth.module'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Module({
  imports: [AuthModule],
  controllers: [BooksController],
  providers: [BooksService, JwtAuthGuard],
})
export class BooksModule {}