import { Injectable } from '@nestjs/common'

@Injectable()
export class AuthService {
    login() {
        return {
            isAuth: true,
            message: "Пользователь зашел"
        }
    }

    logout() {
        return {
            isAuth: false,
            message: "Пользователь вышел"
        }
    }
}
