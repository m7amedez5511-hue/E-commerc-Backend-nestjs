import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({
    required: true,
    type: String,
    unique: true,
    index: true,
    trim: true,
    min: [3, 'name must be at least 3 characters'],
    max: [50, 'name must be at most 50 characters'],
  })
  name: string;

  @Prop({ required: true, type: String, unique: true, index: true, trim: true })
  email: string;

  @Prop({
    required: true,
    type: String,
    min: [6, 'password must be at least 6 characters'],
    max: [20, 'password must be at most 20 characters'],
  })
  password: string;
  @Prop({
    required: true,
    type: String,
    enum: ['admin', 'user'],
    default: 'user',
  })
  role: string;
  @Prop({
    required: false,
    type: String,
  })
  avatar: string;
  @Prop({
    required: false,
    type: Number,
    min: [16, 'age must be at least 16 years old'],
    max: [100, 'age must be at most 100 years old'],
  })
  age: number;
  @Prop({
    required: false,
    type: String,
    //match: [/^\d{10}$/, 'phone number must be 10 digits'],
  })
  phoneNumber: string;
  @Prop({
    type: String,
  })
  adress: string;
  @Prop({
    type: Boolean,
    default: false,
  })
  active: boolean;
  @Prop({
    type: String,
  })
  verificationCode: string;
  @Prop({
    type: String,
    enum: ['male', 'female', 'other'],
  })
  gender: string;
}
export const UserSchema = SchemaFactory.createForClass(User);
