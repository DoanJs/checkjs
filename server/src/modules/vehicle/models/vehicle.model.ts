import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class VehicleModel {
  @Field(() => Int)
  id: number;

  @Field()
  type: string;

  @Field()
  status: string;

  @Field()
  plate: string;

  @Field()
  name: string;

  @Field()
  imageUrl: string;

  @Field()
  fuelLevel: string;

  @Field()
  currentKm: number;

  @Field()
  cleanStatus: string;

  @Field()
  borrowedReason: string;

  @Field()
  borrowedByName: string;

  @Field()
  borrowedById: string;
}
