import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateBorrow_requestInput } from './create-borrow_request.input';

@InputType()
export class UpdateBorrow_requestInput extends PartialType(CreateBorrow_requestInput) {
  @Field(() => Int)
  id: number;
}