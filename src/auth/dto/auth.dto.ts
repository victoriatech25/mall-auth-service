import {IsEmail, IsString, IsNotEmpty, MinLength, IsOptional, IsEnum, MaxLength, Matches} from 'class-validator';
import { Role } from '@prisma/client';

export class RegisterDto {
    @IsEmail({}, { message: '유효한 이메일 형식이 아닙니다.' })
    @IsNotEmpty({ message: '이메일은 필수입니다.' })
    email: string;

    @IsString({ message: '비밀번호는 문자열이어야 합니다.' })
    @IsNotEmpty({ message: '비밀번호는 필수입니다.' })
    @MinLength(8, { message: '비밀번호는 최소 8자 이상이어야 합니다.' })
    @MaxLength(100, { message: '비밀번호는 100자 이하여야 합니다.' })
    password: string;

    @IsString({ message: '이름은 문자열이어야 합니다.' })
    @IsNotEmpty({ message: '이름은 필수입니다.' })
    @MaxLength(50, { message: '이름은 50자 이하여야 합니다.' })
    name: string;

    @IsOptional()
    @IsString({ message: '전화번호는 문자열이어야 합니다.' })
    @MaxLength(30, { message: '전화번호는 30자 이하여야 합니다.' })
    @Matches(/^[0-9+\-\s()]*$/, { message: '전화번호 형식이 올바르지 않습니다.' })
    phone?: string;

    @IsOptional()
    @IsString({ message: '주소는 문자열이어야 합니다.' })
    @MaxLength(255, { message: '주소는 255자 이하여야 합니다.' })
    address?: string;
}

export class UpdateProfileDto {
    @IsOptional()
    @IsString({ message: '전화번호는 문자열이어야 합니다.' })
    @MaxLength(30, { message: '전화번호는 30자 이하여야 합니다.' })
    @Matches(/^[0-9+\-\s()]*$/, { message: '전화번호 형식이 올바르지 않습니다.' })
    phone?: string;

    @IsOptional()
    @IsString({ message: '기본 주소는 문자열이어야 합니다.' })
    @MaxLength(255, { message: '기본 주소는 255자 이하여야 합니다.' })
    addressDefault?: string;
}

export class LoginDto {
    @IsEmail({}, { message: '유효한 이메일 형식이 아닙니다.' })
    @IsNotEmpty({ message: '이메일은 필수입니다.' })
    email: string;

    @IsString({ message: '비밀번호는 문자열이어야 합니다.' })
    @IsNotEmpty({ message: '비밀번호는 필수입니다.' })
    @MinLength(8, { message: '비밀번호는 최소 8자 이상이어야 합니다.' })
    @MaxLength(100, { message: '비밀번호는 100자 이하여야 합니다.' })
    password: string;
}