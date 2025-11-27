// auth-backend/src/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { AuthController } from './app.controller';
import { AppService } from './app.service'; // 1. Ensure this import exists

@Module({
  imports: [/* Add any other modules like MongooseModule, JwtModule here */],
  controllers: [AuthController],
  providers: [AppService], // 2. 👈 FIX: The AuthService MUST be listed here
  exports: [AppService], // 3. Optional, but good if other modules need to use it later
})
export class AuthModule {}