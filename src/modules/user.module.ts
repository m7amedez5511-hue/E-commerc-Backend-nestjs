import { Module } from '@nestjs/common';
import { models } from '../db/model-ganeration';
import { UsersController } from '../controllers';
import { UsersService } from '../services';
import { AuthGuard } from 'src/guard/auth.guard';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [models],
  controllers: [UsersController],
  providers: [UsersService, AuthGuard, JwtModule],
})
export class UsersModule {}
