import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        // 서비스에서 정의한 커스텀 에러 응답
        const errorResponse = exception.getResponse ? exception.getResponse() : null;

        response.status(status).json({
            statusCode: status,
            errorCode: errorResponse?.['errorCode'] || 'C1002', // 기본 에러코드
            message: errorResponse?.['message'] || exception.message || 'Internal Server Error',
            timestamp: new Date().toISOString(),
        });
    }
}