import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleEntity } from './entities/vehicle.entity';
import { CreateVehicleInput } from './inputs/create-vehicle.input';
import { UpdateVehicleInput } from './inputs/update-vehicle.input';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(VehicleEntity)
    private readonly vehicleRepository: Repository<VehicleEntity>,
  ) {}

  async findAll(): Promise<VehicleEntity[]> {
    return this.vehicleRepository.find({
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<VehicleEntity> {
    const vehicle = await this.vehicleRepository.findOne({
      where: { id },
    });

    if (!vehicle) {
      throw new NotFoundException(`Vehicle with id ${id} not found`);
    }

    return vehicle;
  }

  async create(input: CreateVehicleInput): Promise<VehicleEntity> {
    const existingVehicle = await this.vehicleRepository.findOne({
      where: { plate: input.plate },
    });

    if (existingVehicle) {
      throw new ConflictException(`Plate "${input.plate}" already exists`);
    }

    const vehicle = this.vehicleRepository.create({
      type: input.type,
      status: input.status,
      plate: input.plate,
      name: input.name,
      imageUrl: input.imageUrl ?? '',
      fuelLevel: input.fuelLevel,
      currentKm: input.currentKm,
      cleanStatus: input.cleanStatus,
      borrowedReason: input.borrowedReason ?? '',
      borrowedByName: input.borrowedByName ?? '',
      borrowedById: input.borrowedById ?? '',
    });

    return this.vehicleRepository.save(vehicle);
  }

  async update(input: UpdateVehicleInput): Promise<VehicleEntity> {
    const vehicle = await this.vehicleRepository.findOne({
      where: { id: input.id },
    });

    if (!vehicle) {
      throw new NotFoundException(`User with id ${input.id} not found`);
    }

    if (input.plate && input.plate !== vehicle.plate) {
      const existingVehicle = await this.vehicleRepository.findOne({
        where: { plate: input.plate },
      });

      if (existingVehicle && existingVehicle.id !== input.id) {
        throw new ConflictException(`Plate "${input.plate}" already exists`);
      }
    }

    Object.assign(vehicle, {
      type: input.type ?? vehicle.type,
      status: input.status ?? vehicle.status,
      plate: input.plate ?? vehicle.plate,
      name: input.name ?? vehicle.name,
      imageUrl: input.imageUrl ?? vehicle.imageUrl,
      fuelLevel: input.fuelLevel ?? vehicle.fuelLevel,
      currentKm: input.currentKm ?? vehicle.currentKm,
      cleanStatus: input.cleanStatus ?? vehicle.cleanStatus,
      borrowedReason: input.borrowedReason ?? vehicle.borrowedReason,
      borrowedByName: input.borrowedByName ?? vehicle.borrowedByName,
      borrowedById: input.borrowedById ?? vehicle.borrowedById,
    });

    return this.vehicleRepository.save(vehicle);
  }

  async delete(id: number): Promise<boolean> {
    const vehicle = await this.vehicleRepository.findOne({
      where: { id },
    });

    if (!vehicle) {
      throw new NotFoundException(`Vehicle with id ${id} not found`);
    }

    const result = await this.vehicleRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`Vehicle with id ${id} not found`);
    }

    return true;
  }
}
