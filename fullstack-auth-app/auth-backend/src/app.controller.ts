import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AppService } from './app.controller.spec'; //

@Controller('auth')
export class AuthController {
  // 💡 FIX: Inject AuthService
  constructor(private readonly authService: AppService) {} 

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() signInDto: Record<string, any>) {
    // This will now call the signIn method on the correct AuthService
    return this.authService.signIn(signInDto.email, signInDto.password); 
  }

  @Post('register')
  async register(@Body() registerDto: Record<string, any>) {
    // This will now call the register method on the correct AuthService
    return this.authService.register(registerDto.email, registerDto.password);
  }
}