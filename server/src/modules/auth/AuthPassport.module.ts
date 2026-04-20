import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { AuthPassportController } from './AuthPassport.controller';
import { AuthPassportService } from './AuthPassport.service';
import { LoginLocalStrategy } from './LoginLocal.strategy';
import { RegisterLocalStrategy } from './RegisterLocal.strategy';
import { PermissionsGuard } from './authorization/permissions.guard';
import { RolesGuard } from './authorization/roles.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET as string,
    }),
  ],
  controllers: [AuthPassportController],
  providers: [
    AuthPassportService,
    LoginLocalStrategy,
    RegisterLocalStrategy,
    RolesGuard,
    PermissionsGuard,
  ],
  exports: [AuthPassportService, RolesGuard, PermissionsGuard],
})
export class AuthPassportModule {}
