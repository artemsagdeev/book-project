import { Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import type { RequestWithUser } from '../auth/jwt-auth.guard'
import { UsersService } from './users.service'

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me/books')
  getMyBooks(@Req() request: RequestWithUser) {
    return this.usersService.getBooks(request.user.sub)
  }

  @Post('me/books/:bookId')
  addBook(@Req() request: RequestWithUser, @Param('bookId', ParseIntPipe) bookId: number) {
    return this.usersService.addBook(request.user.sub, bookId)
  }

  @Delete('me/books/:bookId')
  deleteBook(@Req() request: RequestWithUser, @Param('bookId', ParseIntPipe) bookId: number) {
    return this.usersService.deleteBook(request.user.sub, bookId)
  }
}
