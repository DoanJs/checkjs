import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthPassportModule } from '../auth/AuthPassport.module';
import { UserEntity } from '../user/entities/user.entity';
import { VehicleEntity } from '../vehicle/entities/vehicle.entity';
import { BorrowRequestResolver } from './borrow_request.resolver';
import { BorrowRequestService } from './borrow_request.service';
import { BorrowRequestEntity } from './entities/borrow_request.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([BorrowRequestEntity, VehicleEntity, UserEntity]),
    AuthPassportModule,
  ],
  providers: [BorrowRequestService, BorrowRequestResolver],
  exports: [BorrowRequestService],
})
export class BorrowRequestModule {}

// import { Module } from '@nestjs/common';
// import { JwtModule } from '@nestjs/jwt';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { UserEntity } from '../user/entities/user.entity';
// import { VehicleEntity } from '../vehicle/entities/vehicle.entity';
// import { Borrow_requestResolver } from './borrow_request.resolver';
// import { Borrow_requestService } from './borrow_request.service';
// import { Borrow_requestEntity } from './entities/borrow_request.entity';

// @Module({
//   imports: [
//     TypeOrmModule.forFeature([Borrow_requestEntity, UserEntity, VehicleEntity]),
//     JwtModule.register({
//       secret: process.env.JWT_ACCESS_SECRET as string,
//     }),
//   ],
//   providers: [Borrow_requestService, Borrow_requestResolver],
//   exports: [Borrow_requestService],
// })
// export class Borrow_requestModule {}
