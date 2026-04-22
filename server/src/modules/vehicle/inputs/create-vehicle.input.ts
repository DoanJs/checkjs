import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateVehicleInput {
  @Field({ nullable: true })
  type: string;

  @Field({ nullable: true })
  status: string;

  @Field({ nullable: true })
  plate: string;

  @Field({ nullable: true })
  name: string;

  @Field({ nullable: true })
  imageUrl: string;

  @Field({ nullable: true })
  fuelLevel: string;

  @Field({ nullable: true })
  currentKm: number;

  @Field({ nullable: true })
  cleanStatus: string;

  // -------------------------------------

  @Field({ nullable: true })
  borrowedReason: string;

  @Field({ nullable: true })
  borrowedByName: string;

  @Field({ nullable: true })
  borrowedById: string;
}
