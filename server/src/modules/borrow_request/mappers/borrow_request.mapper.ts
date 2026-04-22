import { BorrowRequestEntity } from '../entities/borrow_request.entity';
import { Borrow_requestModel } from '../models/borrow_request.model';

export class Borrow_requestMapper {
  static toModel(entity: BorrowRequestEntity): Borrow_requestModel {
    return {
      id: entity.id,

      vehicleId: entity.vehicleId,
      vehicleName: entity.vehicle?.name ?? '',
      plate: entity.vehicle?.plate ?? '',

      requestedByUid: entity.requestedById,
      requestedByName:
        entity.requestedBy?.fullName ?? entity.requestedBy?.email ?? 'Không rõ',

      reason: entity.reason,
      status: entity.status,
      type: entity.type,
    };
  }

  static toModels(entities: BorrowRequestEntity[]): Borrow_requestModel[] {
    return entities.map((e) => this.toModel(e));
  }
}

// import { Borrow_requestEntity } from '../entities/borrow_request.entity';
// import { Borrow_requestModel } from '../models/borrow_request.model';

// export class Borrow_requestMapper {
//   static toModel(entity: Borrow_requestEntity): Borrow_requestModel {
//     return {
//       id: entity.id,
//       plate: entity.plate,
//       reason: entity.reason,
//       requestedByName: entity.requestedByName,
//       requestedByUid: entity.requestedByUid,
//       status: entity.status,
//       type: entity.type,
//       vehicleId: entity.vehicleId,
//       vehicleName: entity.vehicleName,
//     };
//   }

//   static toModels(entities: Borrow_requestEntity[]): Borrow_requestModel[] {
//     return entities.map((e) => this.toModel(e));
//   }
// }
