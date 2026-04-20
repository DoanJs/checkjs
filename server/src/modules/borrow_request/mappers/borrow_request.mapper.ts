import { Borrow_requestEntity } from '../entities/borrow_request.entity';
import { Borrow_requestModel } from '../models/borrow_request.model';

export class Borrow_requestMapper {
  static toModel(entity: Borrow_requestEntity): Borrow_requestModel {
    return {
      id: entity.id,
      plate: entity.plate,
      reason: entity.reason,
      requestedByName: entity.requestedByName,
      requestedByUid: entity.requestedByUid,
      status: entity.status,
      type: entity.type,
      vehicleId: entity.vehicleId,
      vehicleName: entity.vehicleName,
    };
  }

  static toModels(entities: Borrow_requestEntity[]): Borrow_requestModel[] {
    return entities.map((e) => this.toModel(e));
  }
}
