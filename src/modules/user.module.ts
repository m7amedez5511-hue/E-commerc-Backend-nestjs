import { Module } from '@nestjs/common';
import { models } from '../db/model-ganeration';
import { UsersController } from '../controllers';
import { UsersService } from '../services';

@Module({
  imports: [models],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
