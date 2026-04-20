import { VehicleEntity } from '../entities/vehicle.entity';
import { VehicleModel } from '../models/vehicle.model';

export class VehicleMapper {
  static toModel(entity: VehicleEntity): VehicleModel {
    return {
      id: entity.id,
      type: entity.type,
      status: entity.status,
      plate: entity.plate,
      name: entity.name,
      imageUrl: entity.imageUrl,
      fuelLevel: entity.fuelLevel,
      currentKm: entity.currentKm,
      cleanStatus: entity.cleanStatus,
      borrowedReason: entity.borrowedReason,
      borrowedByName: entity.borrowedByName,
      borrowedById: entity.borrowedById,
    };
  }

  static toModels(entities: VehicleEntity[]): VehicleModel[] {
    return entities.map((e) => this.toModel(e));
  }
}
