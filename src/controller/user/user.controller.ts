import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { CreateUserUseCase } from 'src/use-cases/user/createUser';
import type {
  CreateUserRequest,
  CreateUserResponse,
} from 'src/use-cases/user/createUser';
import { FindUserByIdUseCase } from 'src/use-cases/user/findUserById';

@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findUserByIdUseCase: FindUserByIdUseCase,
  ) {}

  @Post()
  async createUser(
    @Body() user: CreateUserRequest,
  ): Promise<CreateUserResponse> {
    return this.createUserUseCase.execute(user);
  }

  @Get(':id')
  async findUserById(@Param('id') id: string) {
    return this.findUserByIdUseCase.execute({ id });
  }
}
