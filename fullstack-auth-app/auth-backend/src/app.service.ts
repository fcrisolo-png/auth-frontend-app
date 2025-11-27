import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  register(email: any, password: any) {
    throw new Error('Method not implemented.');
  }
  signIn(email: any, password: any) {
    throw new Error('Method not implemented.');
  }
  getHello(): string {
    return 'Hello World!';
  }
}
