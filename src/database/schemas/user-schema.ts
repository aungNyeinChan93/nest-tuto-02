/* eslint-disable prettier/prettier */

import { integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { InferInsertModel, InferSelectModel } from "drizzle-orm";



export type UserInsert = InferInsertModel<typeof usersTable>
export type UserSelect = InferSelectModel<typeof usersTable>
export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    age: integer().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
});
