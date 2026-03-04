import {
  IsNotEmpty,
  IsString,
  IsBoolean,
  IsOptional,
  IsEmail,
  Length,
  IsEnum,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  //name
  @IsNotEmpty({ message: 'name is required' })
  @IsString({ message: 'name must be a string' })
  @MinLength(3, { message: 'name must be at least 3 characters' })
  @MaxLength(50, { message: 'name cannot exceed 50 characters' })
  name: string;
  //email
  @IsNotEmpty({ message: 'email is required' })
  @IsEmail({}, { message: 'email must be a valid email address' })
  @IsString({ message: 'email must be a string' })
  email: string;
  //password
  @IsNotEmpty({ message: 'password is required' })
  @IsString({ message: 'password must be a string' })
  @MinLength(6, { message: 'password must be at least 6 characters' })
  @MaxLength(20, { message: 'password cannot exceed 20 characters' })
  password: string;
  //role
  @IsNotEmpty({ message: 'role is required' })
  @IsString({ message: 'role must be a string' })
  @IsEnum(['admin', 'user'], { message: 'role must be either admin or user' })
  role: string;
  //avatar
  @IsOptional()
  @IsString({ message: 'avatar must be a string' })
  avatar?: string;
  //age
  @IsOptional({ message: 'age is optional' })
  age?: number;
  //phone number
  @IsOptional({ message: 'phone number is optional' })
  @IsString({ message: 'phone number must be a string' })
  phoneNumber?: string;
  //address
  @IsOptional({ message: 'address is optional' })
  @IsString({ message: 'address must be a string' })
  address?: string;
  //active
  @IsNotEmpty()
  @IsBoolean()
  active: boolean;
  //verification code
  @IsOptional()
  @IsString({ message: 'verification code must be a string' })
  @Length(6, 6, { message: 'verification code must be 6 characters' })
  verificationCode?: string;
  //gender
  @IsEnum(['male', 'female'], {
    message: 'gender must be either male or female',
  })
  @IsNotEmpty()
  @IsString({ message: 'gender must be a string' })
  gender: string;
}
