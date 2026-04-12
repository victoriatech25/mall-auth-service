import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

describe('AuthController', () => {
    let controller: AuthController;

    const mockAuthService = {
        register: jest.fn(),
        validateUser: jest.fn(),
        login: jest.fn(),
    };

    const mockPrismaService = {
        profile: {
            upsert: jest.fn(),
        },
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthController],
            providers: [
                {
                    provide: AuthService,
                    useValue: mockAuthService,
                },
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        controller = module.get<AuthController>(AuthController);
        jest.clearAllMocks();
    });

    describe('register', () => {
        it('authService.register를 호출하고 결과를 반환해야 한다', async () => {
            const dto = {
                email: 'test@example.com',
                password: 'password1234',
                name: '테스트유저',
            };

            const expected = {
                id: 1,
                email: dto.email,
            };

            mockAuthService.register.mockResolvedValue(expected);

            const result = await controller.register(dto as any);

            expect(mockAuthService.register).toHaveBeenCalledWith(dto);
            expect(result).toEqual(expected);
        });
    });

    describe('login', () => {
        it('사용자를 찾지 못하면 UnauthorizedException을 던져야 한다', async () => {
            const dto = {
                email: 'test@example.com',
                password: 'wrong-password',
            };

            mockAuthService.validateUser.mockResolvedValue(null);

            await expect(controller.login(dto as any)).rejects.toThrow(
                UnauthorizedException,
            );
            expect(mockAuthService.validateUser).toHaveBeenCalledWith(
                dto.email,
                dto.password,
            );
            expect(mockAuthService.login).not.toHaveBeenCalled();
        });

        it('사용자를 찾으면 authService.login을 호출하고 결과를 반환해야 한다', async () => {
            const dto = {
                email: 'test@example.com',
                password: 'password1234',
            };

            const user = {
                userId: 1,
                email: dto.email,
                role: 'USER',
            };

            const loginResult = {
                accessToken: 'mock-token',
            };

            mockAuthService.validateUser.mockResolvedValue(user);
            mockAuthService.login.mockReturnValue(loginResult);

            const result = await controller.login(dto as any);

            expect(mockAuthService.validateUser).toHaveBeenCalledWith(
                dto.email,
                dto.password,
            );
            expect(mockAuthService.login).toHaveBeenCalledWith(user);
            expect(result).toEqual(loginResult);
        });
    });

    describe('validateToken', () => {
        it('req.user 정보를 반환해야 한다', () => {
            const req = {
                user: {
                    userId: 10,
                    email: 'test@example.com',
                    role: 'ADMIN',
                },
            };

            const result = controller.validateToken(req as any);

            expect(result).toEqual({
                userId: 10,
                email: 'test@example.com',
                role: 'ADMIN',
            });
        });
    });

    describe('updateProfile', () => {
        it('프로필이 없으면 upsert의 create로 저장해야 한다', async () => {
            const req = {
                user: {
                    userId: 1,
                },
            };

            const updateDto = {
                phone: '010-1234-5678',
                addressDefault: '서울시 강남구',
            };

            const expected = {
                id: 1,
                userId: 1,
                phone: updateDto.phone,
                addressDefault: updateDto.addressDefault,
            };

            mockPrismaService.profile.upsert.mockResolvedValue(expected);

            const result = await controller.updateProfile(req as any, updateDto as any);

            expect(mockPrismaService.profile.upsert).toHaveBeenCalledWith({
                where: { userId: 1 },
                create: {
                    userId: 1,
                    phone: updateDto.phone,
                    addressDefault: updateDto.addressDefault,
                },
                update: {
                    phone: updateDto.phone,
                    addressDefault: updateDto.addressDefault,
                },
            });
            expect(result).toEqual(expected);
        });

        it('undefined 필드는 update에 포함되지 않아야 한다', async () => {
            const req = {
                user: {
                    userId: 2,
                },
            };

            const updateDto = {
                phone: '010-9999-8888',
                addressDefault: undefined,
            };

            mockPrismaService.profile.upsert.mockResolvedValue({
                id: 2,
                userId: 2,
                phone: updateDto.phone,
            });

            await controller.updateProfile(req as any, updateDto as any);

            expect(mockPrismaService.profile.upsert).toHaveBeenCalledWith({
                where: { userId: 2 },
                create: {
                    userId: 2,
                    phone: updateDto.phone,
                    addressDefault: undefined,
                },
                update: {
                    phone: updateDto.phone,
                },
            });
        });
    });
});