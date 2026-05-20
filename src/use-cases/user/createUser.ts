import { Injectable } from '@nestjs/common';
import { User } from 'src/entities/user/user.entity';
import { UserRepository } from 'src/repositories/user/user-repository';

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
}

export interface CreateUserResponse {
  user: User;
}

@Injectable()
export class CreateUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute({
    email,
    name,
    password,
  }: CreateUserRequest): Promise<CreateUserResponse> {
    const _user = User.create(email, name, password);

    const user = await this.userRepository.create(_user);

    return { user };
  }
}
