import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../user/entities/user.entity';
import { VehicleEntity } from '../vehicle/entities/vehicle.entity';
import {
  BorrowRequestEntity,
  BorrowRequestStatus,
} from './entities/borrow_request.entity';
import { SubmitBorrowRequestInput } from './inputs/submit-borrow-request.input';

@Injectable()
export class BorrowRequestService {
  constructor(
    @InjectRepository(BorrowRequestEntity)
    private readonly borrowRequestRepository: Repository<BorrowRequestEntity>,

    @InjectRepository(VehicleEntity)
    private readonly vehicleRepository: Repository<VehicleEntity>,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async submitBorrowRequest(
    currentUser: {
      sub?: number;
      id?: number;
      email?: string;
      fullName?: string;
    },
    input: SubmitBorrowRequestInput,
  ) {
    const userId = currentUser?.sub ?? currentUser?.id;

    if (!userId) {
      throw new BadRequestException(
        'Không xác định được người dùng đăng nhập.',
      );
    }

    const { vehicleId, reason } = input;

    if (!vehicleId) {
      throw new BadRequestException('Thiếu vehicleId.');
    }

    if (!reason?.trim()) {
      throw new BadRequestException('Vui lòng nhập mục đích mượn xe.');
    }

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng.');
    }

    const vehicle = await this.vehicleRepository.findOne({
      where: { id: vehicleId },
    });

    if (!vehicle) {
      throw new NotFoundException('Không tìm thấy xe.');
    }

    if (vehicle.status !== 'available') {
      throw new ConflictException(
        'Xe hiện không sẵn sàng để gửi yêu cầu mượn.',
      );
    }

    const pendingRequest = await this.borrowRequestRepository.findOne({
      where: {
        vehicleId,
        status: BorrowRequestStatus.PENDING,
      },
    });

    if (pendingRequest) {
      throw new ConflictException('Xe này đã có yêu cầu mượn đang chờ duyệt.');
    }

    const entity = this.borrowRequestRepository.create({
      vehicleId: vehicle.id,
      requestedById: user.id,
      reason: reason.trim(),
      status: BorrowRequestStatus.PENDING,
      type: 'borrow',
    });

    const saved = await this.borrowRequestRepository.save(entity);

    return {
      success: true,
      message: 'Đã gửi yêu cầu mượn xe. Vui lòng chờ admin xác nhận.',
      requestId: saved.id,
    };
  }
}

// import {
//   BadRequestException,
//   ConflictException,
//   ForbiddenException,
//   Injectable,
//   NotFoundException,
// } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Borrow_requestEntity } from './entities/borrow_request.entity';
// import { CreateBorrow_requestInput } from './inputs/create-borrow_request.input';
// import { UserEntity } from '../user/entities/user.entity';
// import { VehicleEntity } from '../vehicle/entities/vehicle.entity';
// import { UpdateBorrow_requestInput } from './inputs/update-borrow_request.input';

// export interface JwtPayload {
//   sub: number;
//   email: string;
//   role: string;
//   position: string;
// }

// @Injectable()
// export class Borrow_requestService {
//   constructor(
//     @InjectRepository(Borrow_requestEntity)
//     private readonly borrow_requestRepository: Repository<Borrow_requestEntity>,
//     @InjectRepository(UserEntity)
//     private readonly userRepository: Repository<UserEntity>,
//     @InjectRepository(VehicleEntity)
//     private readonly vehicleRepository: Repository<VehicleEntity>,
//   ) {}

//   async findAll(): Promise<Borrow_requestEntity[]> {
//     return this.borrow_requestRepository.find({
//       order: { id: 'ASC' },
//     });
//   }

//   async findOne(id: number): Promise<Borrow_requestEntity> {
//     const borrow_request = await this.borrow_requestRepository.findOne({
//       where: { id },
//     });

//     if (!borrow_request) {
//       throw new NotFoundException(`Borrow_request with id ${id} not found`);
//     }

//     return borrow_request;
//   }

//   async create(
//     input: CreateBorrow_requestInput,
//     currentUser: JwtPayload,
//   ): Promise<Borrow_requestEntity> {
//     const { vehicleId, reason } = input;

//     if (!vehicleId) {
//       throw new BadRequestException('Thiếu vehicleId.');
//     }

//     if (!reason?.trim()) {
//       throw new BadRequestException('Vui lòng nhập mục đích mượn xe.');
//     }

//     const user = await this.userRepository.findOne({
//       where: { id: currentUser.sub },
//     });

//     if (!user) {
//       throw new NotFoundException('Không tìm thấy người dùng.');
//     }

//     const vehicle = await this.vehicleRepository.findOne({
//       where: { id: vehicleId },
//     });

//     if (!vehicle) {
//       throw new NotFoundException('Không tìm thấy xe.');
//     }

//     if (vehicle.status !== 'available') {
//       throw new ConflictException(
//         'Xe hiện không sẵn sàng để gửi yêu cầu mượn.',
//       );
//     }

//     const existingPendingRequest = await this.borrow_requestRepository.findOne({
//       where: {
//         vehicleId: vehicleId,
//         status: 'pending',
//       },
//     });

//     if (existingPendingRequest) {
//       throw new ConflictException('Xe này đã có yêu cầu mượn đang chờ duyệt.');
//     }

//     const borrowRequest = this.borrow_requestRepository.create({
//       vehicleId: vehicle.id,
//       vehicleName: vehicle.name,
//       plate: vehicle.plate,
//       status: 'pending',

//       requestedByUid: user.id, // number luôn
//       requestedByName: user.fullName,
//       reason: reason.trim(),
//       type: 'borrow',
//     });

//     return this.borrow_requestRepository.save(borrowRequest);
//   }

//   async update(
//     id: number,
//     input: UpdateBorrow_requestInput,
//     currentUser: JwtPayload,
//   ): Promise<Borrow_requestEntity> {

//     const borrowRequest = await this.borrow_requestRepository.findOne({
//       where: { id },
//     });

//     if (!borrowRequest) {
//       throw new NotFoundException(`Borrow request with id ${id} not found`);
//     }

//     if (borrowRequest.status !== 'pending') {
//       throw new ConflictException('Chỉ được cập nhật yêu cầu đang chờ duyệt.');
//     }

//     const userId = Number(currentUser.sub);

//     if (borrowRequest.requestedByUid !== userId) {
//       throw new ForbiddenException('Bạn không có quyền cập nhật yêu cầu này.');
//     }

//     if (input.reason !== undefined) {
//       const reason = input.reason.trim();

//       if (!reason) {
//         throw new BadRequestException('Vui lòng nhập mục đích mượn xe.');
//       }

//       borrowRequest.reason = reason;
//     }

//     if (
//       input.vehicleId !== undefined &&
//       input.vehicleId !== borrowRequest.vehicleId
//     ) {
//       const vehicle = await this.vehicleRepository.findOne({
//         where: { id: input.vehicleId },
//       });

//       if (!vehicle) {
//         throw new NotFoundException('Không tìm thấy xe.');
//       }

//       if (vehicle.status !== 'available') {
//         throw new ConflictException(
//           'Xe hiện không sẵn sàng để gửi yêu cầu mượn.',
//         );
//       }

//       const existingPendingRequest =
//         await this.borrow_requestRepository.findOne({
//           where: {
//             vehicleId: input.vehicleId,
//             status: 'pending',
//           },
//         });

//       if (existingPendingRequest && existingPendingRequest.id !== id) {
//         throw new ConflictException(
//           'Xe này đã có yêu cầu mượn đang chờ duyệt.',
//         );
//       }

//       borrowRequest.vehicleId = vehicle.id;
//       borrowRequest.vehicleName = vehicle.name;
//       borrowRequest.plate = vehicle.plate;
//     }

//     return await this.borrow_requestRepository.save(borrowRequest);
//   }

//   async remove(
//     id: number,
//     currentUser: JwtPayload,
//   ): Promise<Borrow_requestEntity> {
//     const borrowRequest = await this.borrow_requestRepository.findOne({
//       where: { id },
//     });

//     if (!borrowRequest) {
//       throw new NotFoundException(`Borrow request with id ${id} not found`);
//     }

//     if (borrowRequest.status !== 'pending') {
//       throw new ConflictException('Chỉ được xóa yêu cầu đang chờ duyệt.');
//     }

//     const userId = Number(currentUser.sub);

//     if (borrowRequest.requestedByUid !== userId) {
//       throw new ForbiddenException('Bạn không có quyền xóa yêu cầu này.');
//     }

//     await this.borrow_requestRepository.remove(borrowRequest);

//     return borrowRequest;
//   }
// }
