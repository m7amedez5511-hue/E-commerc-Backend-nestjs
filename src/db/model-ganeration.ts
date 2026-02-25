import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './models/user.model';

export const models = MongooseModule.forFeature([
  { name: User.name, schema: UserSchema },
]);
