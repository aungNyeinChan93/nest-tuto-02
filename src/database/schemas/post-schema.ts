/* eslint-disable prettier/prettier */
import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { usersTable } from "./user-schema";
import { timestamp } from "drizzle-orm/pg-core";
import { InferInsertModel, InferSelectModel, relations } from "drizzle-orm";


export type PostInsert = InferInsertModel<typeof postTable>
export type PostSelect = InferSelectModel<typeof postTable>

export const postTable = pgTable('posts', {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    description: text().notNull(),
    author_id: integer().references(() => usersTable?.id, { onDelete: 'cascade' }),

    created_at: timestamp().defaultNow().notNull(),
    updated_at: timestamp().notNull().$onUpdate(() => new Date())
});


export const postRelations = relations(postTable, ({ one }) => ({
    author: one(usersTable, {
        fields: [postTable?.author_id],
        references: [usersTable.id]
    })
}))