import {Controller, Post, Body, UnauthorizedException, Get, UseGuards, Req, Patch} from '@nestjs/common';
import { AuthService } from './auth.service';
import {JwtAuthGuard} from "./jwt-auth.guard";
import {PrismaService} from "../prisma/prisma.service";
import {LoginDto, RegisterDto, UpdateProfileDto} from "./dto/auth.dto";
import {ErrorCode} from "../common/error-code";

@Controller('auth')
export class AuthController {
  constructor(
      private readonly authService: AuthService,
      private readonly prisma: PrismaService,
  ) {}

  @Post('register')
  async register(@Body() createUserDto: RegisterDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException(ErrorCode.NO_PASSWORD_MATCH);
    }
    return this.authService.login(user);
  }

  @Get('validate')
  @UseGuards(JwtAuthGuard)
  validateToken(@Req() req) {
    return {
      userId: req.user.userId,
      email: req.user.email,
      role: req.user.role,
    };
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Req() req, @Body() updateDto: UpdateProfileDto) {
    return this.prisma.profile.upsert({
      where: { userId: req.user.userId },
      create: {
        userId: req.user.userId,
        phone: updateDto.phone,
        addressDefault: updateDto.addressDefault,
      },
      update: {
        ...(updateDto.phone !== undefined ? { phone: updateDto.phone } : {}),
        ...(updateDto.addressDefault !== undefined ? { addressDefault: updateDto.addressDefault } : {}),
      },
    });
  }
}