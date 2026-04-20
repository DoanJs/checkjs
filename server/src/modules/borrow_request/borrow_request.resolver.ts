import { UseGuards } from '@nestjs/common';
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GraphQLGuard } from '../auth/GraphQL.Guard';
import { CurrentUser } from '../auth/User.decorator.graphql';
import { Borrow_requestService } from './borrow_request.service';
import { CreateBorrow_requestInput } from './inputs/create-borrow_request.input';
import { UpdateBorrow_requestInput } from './inputs/update-borrow_request.input';
import { Borrow_requestMapper } from './mappers/borrow_request.mapper';
import { Borrow_requestModel } from './models/borrow_request.model';
import { PermissionsGuard } from '../auth/authorization/permissions.guard';
import { Permission } from '../auth/authorization/permission.enum';
import { Permissions } from '../auth/authorization/permissions.decorator';
import { RolesGuard } from '../auth/authorization/roles.guard';
import { Role } from '../auth/authorization/role.enum';
import { Roles } from '../auth/authorization/roles.decorator';

@Resolver(() => Borrow_requestModel)
// @UseGuards(GraphQLGuard)
@UseGuards(GraphQLGuard, RolesGuard)
@Roles(Role.ADMIN)
export class Borrow_requestResolver {
  constructor(private readonly borrow_requestService: Borrow_requestService) {}

  @Query(() => [Borrow_requestModel], { name: 'borrow_requests' })
  // @UseGuards(PermissionsGuard)
  // @Permissions(Permission.BORROW_REQUEST_READ_OWN)
  async borrow_requests(): Promise<Borrow_requestModel[]> {
    const entities = await this.borrow_requestService.findAll();
    return Borrow_requestMapper.toModels(entities);
  }

  @Query(() => Borrow_requestModel, { name: 'borrow_request' })
  async borrow_request(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<Borrow_requestModel> {
    const entity = await this.borrow_requestService.findOne(id);
    return Borrow_requestMapper.toModel(entity);
  }

  @Mutation(() => Borrow_requestModel)
  async createBorrow_request(
    @CurrentUser() user: any,
    @Args('input') input: CreateBorrow_requestInput,
  ): Promise<Borrow_requestModel> {
    const entity = await this.borrow_requestService.create(input, user);
    return Borrow_requestMapper.toModel(entity);
  }

  @Mutation(() => Borrow_requestModel)
  async updateBorrow_request(
    @CurrentUser() user: any,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateBorrow_requestInput,
  ): Promise<Borrow_requestModel> {
    const entity = await this.borrow_requestService.update(id, input, user);
    return Borrow_requestMapper.toModel(entity);
  }

  @Mutation(() => Borrow_requestModel, { name: 'deleteBorrow_request' })
  async deleteBorrow_request(
    @CurrentUser() user: any,
    @Args('id', { type: () => Int }) id: number,
  ): Promise<Borrow_requestModel> {
    return this.borrow_requestService.remove(id, user);
  }
}
