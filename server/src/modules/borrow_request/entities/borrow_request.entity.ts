import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'Borrow_requests' })
export class Borrow_requestEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'Borrow_requestID_PK' })
  id: number;

  @Column({ type: 'nvarchar', length: 150 })
  plate: string;

  @Column({ type: 'nvarchar', length: 150 })
  reason: string;

  @Column({ type: 'nvarchar', length: 150 })
  requestedByName: string;

  @Column({ type: 'int' })
  requestedByUid: number;

  @Column({ type: 'nvarchar', length: 150 })
  status: string;

  @Column({ type: 'nvarchar', length: 150 })
  type: string;

  @Column({ type: 'int' })
  vehicleId: number;

  @Column({ type: 'nvarchar', length: 150 })
  vehicleName: string;
}
