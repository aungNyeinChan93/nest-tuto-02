/* eslint-disable prettier/prettier */

import 'dotenv/config';
import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { db } from 'src/database/drizzle';
import { postTable } from 'src/database/schema';
import { desc } from 'drizzle-orm';
import { eq } from 'drizzle-orm';


@Injectable()
export class PostsService {
  async create(createPostDto: CreatePostDto) {
    const [{ id }] = await db.insert(postTable).values(createPostDto).returning({ id: postTable.id });
    return { id };
  }

  async findAll() {
    const posts = await db.query.postTable.findMany({
      with: { author: true },
      orderBy: desc(postTable?.created_at)
    })
    return posts;
  }

  async findOne(id: string) {
    const post = await db.query.postTable.findFirst({
      where: eq(postTable.id, id),
      with: { author: { columns: { name: true, id: true } } }
    })
    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    const [{ name }] = await db.update(postTable).set(updatePostDto).where(eq(postTable.id, id)).returning({ name: postTable?.name })
    return { message: `${name} post was updated!` }
  }

  async remove(id: string) {
    await db.delete(postTable).where(eq(postTable.id, id))
    return this.findAll()
  }
}
