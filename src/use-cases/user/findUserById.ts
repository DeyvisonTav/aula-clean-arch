import { Injectable } from '@nestjs/common';
import { User } from 'src/entities/user/user.entity';
import { UserRepository } from 'src/repositories/user/user-repository';

export interface FindUserByIdRequest {
  id: string;
}

export interface FindUserByIdResponse {
  user: User;
}

@Injectable()
export class FindUserByIdUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute({ id }: FindUserByIdRequest): Promise<FindUserByIdResponse> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error('User not found');
    }

    return { user };
  }
}
