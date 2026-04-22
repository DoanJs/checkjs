// import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// @Entity({ name: 'Borrow_requests' })
// export class Borrow_requestEntity {
//   @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'Borrow_requestID_PK' })
//   id: number;

//   @Column({ type: 'nvarchar', length: 150 })
//   plate: string;

//   @Column({ type: 'nvarchar', length: 150 })
//   reason: string;

//   @Column({ type: 'nvarchar', length: 150 })
//   requestedByName: string;

//   @Column({ type: 'int' })
//   requestedByUid: number;

//   @Column({ type: 'nvarchar', length: 150 })
//   status: string;

//   @Column({ type: 'nvarchar', length: 150 })
//   type: string;

//   @Column({ type: 'int' })
//   vehicleId: number;

//   @Column({ type: 'nvarchar', length: 150 })
//   vehicleName: string;
// }

import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from '../../user/entities/user.entity';
import { VehicleEntity } from '../../vehicle/entities/vehicle.entity';

export enum BorrowRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  RETURNED = 'returned',
}

@Entity({ name: 'borrow_requests' })
export class BorrowRequestEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  vehicleId: number;

  @ManyToOne(() => VehicleEntity, { nullable: false })
  @JoinColumn({ name: 'vehicleId' })
  vehicle: VehicleEntity;

  @Column()
  requestedById: number;

  @ManyToOne(() => UserEntity, { nullable: false })
  @JoinColumn({ name: 'requestedById' })
  requestedBy: UserEntity;

  @Column({ type: 'nvarchar', length: 1000 })
  reason: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: BorrowRequestStatus.PENDING,
  })
  status: BorrowRequestStatus;

  @Column({ type: 'varchar', length: 20, default: 'borrow' })
  type: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
