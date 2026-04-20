import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateBorrow_requestInput {
  @Field({ nullable: true })
  id: number;

  @Field({ nullable: true })
  plate: string;

  @Field({ nullable: true })
  reason: string;

  @Field({ nullable: true })
  requestedByName: string;

  @Field({ nullable: true })
  requestedByUid: number;

  @Field({ nullable: true })
  status: string;

  @Field({ nullable: true })
  type: string;

  @Field({ nullable: true })
  vehicleId: number;

  @Field({ nullable: true })
  vehicleName: string;
}
