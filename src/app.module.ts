import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://mohamed:mo573573mo@cluster0.yw2kljh.mongodb.net/e-commerce',
    ),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
