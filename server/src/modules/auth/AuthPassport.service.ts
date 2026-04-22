import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as Crypto from 'crypto-js';
import { Request, Response } from 'express';
import { JwtPayload, SignOptions } from 'jsonwebtoken';
import { Repository } from 'typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { buildPermissionsFromRoles } from './authorization/rbac.helper';
import { Role } from './authorization/role.enum';
import { AccessTokenType } from './authentication/type/accessToken.type';

@Injectable()
export class AuthPassportService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    private jwtService: JwtService,
  ) {}

  async validateLogin(email: string, password: string): Promise<any> {
    const account = await this.userRepository.findOne({
      where: { email },
    });

    if (!account) {
      throw new UnauthorizedException('Tài khoản không tồn tại!');
    }
    if (Crypto.SHA512(password).toString() != account.password) {
      throw new UnauthorizedException('Mật khẩu không chính xác!');
    }
    return account;
  }

  async validateRegister(email: string, password: string): Promise<any> {
    const account = await this.userRepository.findOne({
      where: { email },
    });
    if (account) {
      throw new UnauthorizedException('Tài khoản này đã tồn tại!');
    }
    return { email, password };
  }

  async login(req: Request, res: Response): Promise<AccessTokenType> {
    const account = req.user as UserEntity;

    const roles: Role[] = [account.role]; // 👈 convert sang array
    const permissions = buildPermissionsFromRoles(roles);

    const payload = {
      id: account.id,
      email: account.email,
      role: account.role,
      position: account.position,
      roles,
      permissions,
    };

    const access_token = this.jwtService.sign(payload, {
      expiresIn: process.env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
      secret: process.env.JWT_ACCESS_SECRET as string,
    });

    const refresh_token = this.jwtService.sign(payload, {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'],
      secret: process.env.JWT_REFRESH_SECRET as string,
    });

    res.cookie(process.env.JWT_REFRESH_COOKIE_NAME as string, refresh_token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/refresh_token',
    });

    return {
      access_token,
    };
  }

  async register(req: Request) {
    const { email, password, role, position } = req.body;
    const hashPassword = Crypto.SHA512(password).toString();
    const newAccount = this.userRepository.create({
      email,
      password: hashPassword,
      role: role,
      position: position,
    });
    await this.userRepository.save(newAccount);
    return newAccount;
  }

  async refresh_token(req: Request, res: Response): Promise<AccessTokenType> {
    const refreshToken = req.cookies[process.env.JWT_REFRESH_COOKIE_NAME];
    if (!refreshToken) {
      throw new UnauthorizedException('refresh token not exist!');
    }

    try {
      const decodeUser = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET as string,
      }) as JwtPayload;

      const existingUser = await this.userRepository.findOne({
        where: { email: decodeUser.email },
      });

      if (!existingUser[0]) {
        throw new UnauthorizedException('Account not exist in Database !');
      }

      const payload = {
        id: existingUser[0].id,
        fullName: existingUser[0].fullName,
        role: existingUser[0].role,
        position: existingUser[0].position,
      };

      const refresh_token = this.jwtService.sign(
        {
          ...payload,
          password: existingUser.password,
        },
        {
          expiresIn: process.env
            .JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'],
          secret: process.env.JWT_REFRESH_SECRET as string,
        },
      );

      res.cookie(process.env.JWT_REFRESH_COOKIE_NAME as string, refresh_token, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/refresh_token',
      });

      return {
        access_token: this.jwtService.sign(
          { ...payload },
          {
            expiresIn: process.env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
            secret: process.env.JWT_ACCESS_SECRET as string,
          },
        ),
      };
    } catch (error) {
      throw new UnauthorizedException('Refresh token not valid!');
    }
  }

  async logout(req: any, res: Response): Promise<boolean> {
    res.clearCookie(process.env.JWT_REFRESH_COOKIE_NAME, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/refresh_token',
    });

    return true;
  }

  // async getAccountLogin(AccountID: number): Promise<Account> {
  //   const account = await this.userRepository.query(
  //     SP_GET_DATA('Accounts', `'AccountID = ${AccountID}'`, 'AccountID', 0, 0),
  //   );
  //   return account;
  // }
}
