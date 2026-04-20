import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Borrow_requestModel {
  @Field(() => Int)
  id: number;

  @Field()
  plate: string;

  @Field()
  reason: string;

  @Field()
  requestedByName: string;

  @Field()
  requestedByUid: number;

  @Field()
  status: string;

  @Field()
  type: string;

  @Field(() => Int)
  vehicleId: number;

  @Field()
  vehicleName: string;
}
