import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'Vehicles' })
export class VehicleEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'VerhicleID_PK' })
  id: number;

  @Column({ type: 'nvarchar', length: 150 })
  type: string;

  @Column({ type: 'nvarchar', length: 150 })
  status: string;

  @Column({ type: 'nvarchar', length: 150, unique: true })
  plate: string;

  @Column({ type: 'nvarchar', length: 150 })
  name: string;

  @Column({ type: 'nvarchar', length: 150, default: '' })
  imageUrl: string;

  @Column({ type: 'nvarchar', length: 150 })
  fuelLevel: string;

  @Column({ type: 'int' })
  currentKm: string;

  @Column({ type: 'nvarchar', length: 150 })
  cleanStatus: string;

  @Column({ type: 'nvarchar', length: 150 })
  borrowedReason: string;

  @Column({ type: 'nvarchar', length: 150 })
  borrowedByName: string;

  @Column({ type: "int" })
  borrowedById: string;
}
