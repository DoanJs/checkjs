import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { GraphQLGuard } from '../auth/authentication/graphql.guard';
import { CurrentUser } from '../auth/authentication/User.decorator.graphql';
import { Permission } from '../auth/authorization/permission.enum';
import { Permissions } from '../auth/authorization/permissions.decorator';
import { PermissionsGuard } from '../auth/authorization/permissions.guard';
import { BorrowRequestService } from './borrow_request.service';
import { SubmitBorrowRequestInput } from './inputs/submit-borrow-request.input';
import { SubmitBorrowRequestResponse } from './models/submit-borrow-request-response.model';

@Resolver()
@UseGuards(GraphQLGuard)
export class BorrowRequestResolver {
  constructor(private readonly borrowRequestService: BorrowRequestService) {}

  @Mutation(() => SubmitBorrowRequestResponse)
  @UseGuards(PermissionsGuard)
  @Permissions(Permission.BORROW_REQUEST_CREATE)
  async submitBorrowRequest(
    @CurrentUser() user: any,
    @Args('input') input: SubmitBorrowRequestInput,
  ): Promise<SubmitBorrowRequestResponse> {
    return this.borrowRequestService.submitBorrowRequest(user, input);
  }
}

// import { UseGuards } from '@nestjs/common';
// import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
// import { GraphQLGuard } from '../auth/authentication/GraphQL.Guard';
// import { CurrentUser } from '../auth/authentication/User.decorator.graphql';
// import { Borrow_requestService } from './borrow_request.service';
// import { CreateBorrow_requestInput } from './inputs/create-borrow_request.input';
// import { UpdateBorrow_requestInput } from './inputs/update-borrow_request.input';
// import { Borrow_requestMapper } from './mappers/borrow_request.mapper';
// import { Borrow_requestModel } from './models/borrow_request.model';
// import { PermissionsGuard } from '../auth/authorization/permissions.guard';
// import { Permission } from '../auth/authorization/permission.enum';
// import { Permissions } from '../auth/authorization/permissions.decorator';
// import { RolesGuard } from '../auth/authorization/roles.guard';
// import { Role } from '../auth/authorization/role.enum';
// import { Roles } from '../auth/authorization/roles.decorator';

// @Resolver(() => Borrow_requestModel)
// @UseGuards(GraphQLGuard)
// // Dùng thêm RolesGuard và @Roles(Role.ADMIN) khi cần kiểm tra vai trò tổng quát của user
// // @UseGuards(GraphQLGuard, RolesGuard)
// // @Roles(Role.ADMIN)
// export class Borrow_requestResolver {
//   constructor(private readonly borrow_requestService: Borrow_requestService) {}

//   @Query(() => [Borrow_requestModel], { name: 'borrow_requests' })
//   // Dùng khi cần kiểm tra quyền cụ thể
//   @UseGuards(PermissionsGuard)
//   @Permissions(Permission.BORROW_REQUEST_READ_OWN)
//   async borrow_requests(): Promise<Borrow_requestModel[]> {
//     const entities = await this.borrow_requestService.findAll();
//     return Borrow_requestMapper.toModels(entities);
//   }

//   @Query(() => Borrow_requestModel, { name: 'borrow_request' })
//   async borrow_request(
//     @Args('id', { type: () => Int }) id: number,
//   ): Promise<Borrow_requestModel> {
//     const entity = await this.borrow_requestService.findOne(id);
//     return Borrow_requestMapper.toModel(entity);
//   }

//   @Mutation(() => Borrow_requestModel)
//   async createBorrow_request(
//     @CurrentUser() user: any,
//     @Args('input') input: CreateBorrow_requestInput,
//   ): Promise<Borrow_requestModel> {
//     const entity = await this.borrow_requestService.create(input, user);
//     return Borrow_requestMapper.toModel(entity);
//   }

//   @Mutation(() => Borrow_requestModel)
//   async updateBorrow_request(
//     @CurrentUser() user: any,
//     @Args('id', { type: () => Int }) id: number,
//     @Args('input') input: UpdateBorrow_requestInput,
//   ): Promise<Borrow_requestModel> {
//     const entity = await this.borrow_requestService.update(id, input, user);
//     return Borrow_requestMapper.toModel(entity);
//   }

//   @Mutation(() => Borrow_requestModel, { name: 'deleteBorrow_request' })
//   async deleteBorrow_request(
//     @CurrentUser() user: any,
//     @Args('id', { type: () => Int }) id: number,
//   ): Promise<Borrow_requestModel> {
//     return this.borrow_requestService.remove(id, user);
//   }
// }
