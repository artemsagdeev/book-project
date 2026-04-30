import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { compare, hash } from 'bcrypt'
import { PrismaService } from '../../prisma/prisma.service'
import { LoginAuthDto } from './dto/login-auth.dto'
import { RegisterAuthDto } from './dto/register-auth.dto'

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(registerAuthDto: RegisterAuthDto) {
    const existingEmail = await this.prisma.user.findUnique(
      {
        where: { email: registerAuthDto.email }
    }
  )
    if (existingEmail) {
      throw new BadRequestException('Пользователь с таким email уже существует!')
    }

    const hashedPassword = await hash(registerAuthDto.password, 10)

    await this.prisma.user.create(
      {
        data: {
          email: registerAuthDto.email,
          password: hashedPassword
      }
    })
    return {
      detail: `Пользователь успешно зарегистрирован!`
    }
  }

  async login(loginAuthDto: LoginAuthDto) {
    const user = await this.prisma.user.findUnique(
      {
        where: { email: loginAuthDto.email }
    }
  )

    if (!user) {
      throw new UnauthorizedException(`Пользователя с почтой ${loginAuthDto.email} не существует!`)
    }

    const isValidPassword = await compare(loginAuthDto.password, user.password)

    if (!isValidPassword) {
      throw new UnauthorizedException('Пароль был введен не верно!')
    }

    const token = this.jwt.sign(
      {
        sub: user.id,
        email: user.email
    }
  )

    return {
        detail: 'Пользователь успешно авторизовался!',
        data: {
          userId: user.id,
          accessToken: token
      }
    }
  }
}
