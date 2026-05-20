import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../user/user-repository';
import { User } from 'generated/prisma/client';
import { PrismaService } from '../../../services/prisma.service';

@Injectable()
export class UserPrismaRepository extends UserRepository {
  constructor(private prisma: PrismaService) {
    super();
  }

  async create(user: User): Promise<User> {
    const userCreated = await this.prisma.user.create({
      data: {
        email: user.name,
        name: user.name,
        password: user.password,
      },
    });
    return userCreated;
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });
    return user;
  }
}
