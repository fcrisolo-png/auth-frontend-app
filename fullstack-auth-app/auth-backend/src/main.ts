// auth-backend/src/main.ts
import { NestFactory } from '@nestjs/core';
import { AuthModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  // Enable CORS for the frontend on port 3000
  app.enableCors({
    origin: 'http://localhost:3000', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  // Set the backend port to 4000
  await app.listen(4000); 
}
bootstrap();