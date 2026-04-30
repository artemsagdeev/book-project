import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Request } from 'express'

export type JwtPayload = {
  sub: number
  email: string
}

export type RequestWithUser = Request & { user: JwtPayload }

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>()
    const token = this.getTokenFromHeader(request)

    if (!token) {
      throw new UnauthorizedException('Токен не передан')
    }

    try {
      request.user = this.jwt.verify<JwtPayload>(token)
      return true
    } catch {
      throw new UnauthorizedException('Неверный токен')
    }
  }
  
  private getTokenFromHeader(request: Request) {
    const authHeader = request.headers.authorization
    if (!authHeader) {
      return undefined
    }

    const [type, token] = authHeader.split(' ')

    if (type !== 'Bearer') {
      return undefined
    }

    return token
  }
}
