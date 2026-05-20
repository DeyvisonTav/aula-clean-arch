import { Module } from '@nestjs/common';
import { UserController } from 'src/controller/user/user.controller';
import { UserPrismaRepository } from 'src/repositories/prisma/user/user-repository';
import { UserRepository } from 'src/repositories/user/user-repository';
import { CreateUserUseCase } from 'src/use-cases/user/createUser';
import { FindUserByIdUseCase } from 'src/use-cases/user/findUserById';

@Module({
  controllers: [UserController],
  providers: [
    {
      provide: UserRepository,
      useClass: UserPrismaRepository,
    },
    CreateUserUseCase,
    FindUserByIdUseCase,
  ],
  exports: [CreateUserUseCase, FindUserByIdUseCase],
})
export class UserModule {}
