import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Request } from 'express';
import { User, UserDocument } from '../db/models/user.model';

interface JwtPayload {
  _id: string;
  email: string;
  name: string;
  role: string;
  // add other claims if you set them
}

interface AuthRequest extends Request {
  authUser?: Partial<UserDocument>;
}

const TOKEN_PREFIX = 'nest__';
const JWT_SECRET =
  process.env.JWT_SECRET ||
  'shdfbjshdfbjsdhfbjsdhbcvjsahfdujytcsjhvvvvvvvvvvvvvsyfdtku';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<AuthRequest>();

    const token = this.extractToken(req);

    if (!token) {
      throw new UnauthorizedException('Please log in first');
    }

    const payload = this.verifyToken(token);
    console.log('Payload:', payload);

    const user = await this.userModel
      .findById(payload._id, 'email name role')
      .lean()
      .exec();

    if (!user) {
      throw new UnauthorizedException('User does not exist');
    }

    req.authUser = user;
    return true;
  }

  private extractToken(req: AuthRequest): string | undefined {
    const raw = req.headers.accesstoken as string | undefined;
    if (!raw || !raw.startsWith(TOKEN_PREFIX)) {
      return undefined;
    }
    return raw.split(TOKEN_PREFIX)[1];
  }

  private verifyToken(token: string): JwtPayload {
    try {
      console.log('invalid signature');

      return this.jwtService.verify<JwtPayload>(token, {
        secret: JWT_SECRET,
      });
    } catch (error) {
      console.log('Error verifying token:', error);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new UnauthorizedException(error.message || 'Invalid token');
    }
  }
}
