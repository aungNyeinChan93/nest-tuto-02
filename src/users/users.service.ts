/* eslint-disable prettier/prettier */
import 'dotenv/config'
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { db } from 'src/database/drizzle';
import { UserInsert, UserSelect, usersTable } from 'src/database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class UsersService {
  async create(createUserDto: CreateUserDto) {
    const [result] = await db.insert(usersTable).values(createUserDto as UserInsert).returning({
      id: usersTable.id
    })
    return { ...result };
  }

  async findAll(): Promise<UserSelect[]> {
    const users: UserSelect[] = await db.query.usersTable.findMany({
      orderBy: (table, fns) => fns.desc(table?.id)
    })
    return users;
  }

  async findOne(id: number) {
    const user = await db.query.usersTable.findFirst({
      where: eq(usersTable?.id, id)
    })
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const [{ userId }] = await db.update(usersTable)
      .set({ ...updateUserDto as UserInsert })
      .where(eq(usersTable.id, id)).returning({
        userId: usersTable?.id,
      })
    const updateUser = await this.findOne(userId);
    return updateUser;
  }

  async remove(id: number) {
    const [{ name }] = await db.delete(usersTable).where(eq(usersTable.id, id)).returning({ name: usersTable?.name })
    return { message: `${name} was deleted!` };
  }
}
