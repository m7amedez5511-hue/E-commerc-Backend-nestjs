import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from '../services/user.service';
import { CreateUserDto } from '../dto/user/create-user.dto';
import type { Request, Response } from 'express';
import { AuthGuard } from '../guard/auth.guard';
import { JwtService } from '@nestjs/jwt';
//jwt interface
interface JwtPayload {
  _id: string;
  email: string;
  name: string;
  role: string;
  // add other claims if you set them
}
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}
  @Get('all')
  findAll(): string[] {
    return this.usersService.findAll();
  }
  //create user
  /**
   * user/create
   * @description This endpoint creates a new user with the provided details.
   * @param createUserDto
   * @returns {string} The created user's name
   */
  @Post('register')
  async create(
    @Body(new ValidationPipe({ forbidNonWhitelisted: true }))
    createUserDto: CreateUserDto,
    @Res() res: Response,
  ): Promise<object> {
    const result = await this.usersService.create(createUserDto);
    //create access token for the created user
    const accessToken = this.jwtService.sign(
      {
        _id: (result as JwtPayload)._id,
        email: (result as JwtPayload).email,
        role: (result as JwtPayload).role,
      } as JwtPayload,
      {
        expiresIn: '1d',
        secret: process.env.JWT_SECRET || 'my-secret-login',
      },
    );
    return res.status(201).json({
      message: 'User created successfully',
      data: result,
      accessToken,
    });
  }
  /**login
   * user/login
   * @description This endpoint authenticates a user and returns an access token if the credentials are valid.
   * @param createUserDto An object containing the user's login credentials (e.g., email and password).
   */
  @Post()
  async login(@Req() req: Request, @Res() res: Response) {
    const result = await this.usersService.login(req);
    //create access token for the logged in user
    const accessToken = this.jwtService.sign(
      {
        _id: (result as JwtPayload)._id,
        email: (result as JwtPayload).email,
        role: (result as JwtPayload).role,
      } as JwtPayload,
      {
        expiresIn: '1d',
        secret: process.env.JWT_SECRET || 'my-secret-login',
      },
    );
    res.status(200).json({
      message: 'Login successful',
      data: result,
      accessToken,
    });
  }
  //getuser data by username
  /**
   * user/:username
   * @description This endpoint retrieves a user's details based on their username.
   * @param username The username of the user to retrieve
   * @returns {object} The user's details or null if not found
   */
  @Get('profile')
  @UseGuards(AuthGuard)
  async getUser(@Res() res: Response, @Req() req: Request): Promise<object> {
    //get the user data from the request object that was set in the AuthGuard
    const result = await this.usersService.getProfile(req);
    return res.status(200).json({
      message: 'User retrieved successfully',
      data: result,
    });
  }
}
