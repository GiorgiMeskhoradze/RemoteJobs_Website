import { pgTable, uuid, text, timestamp, date, integer, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Users table
export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull().unique(),
    name: text("name").notNull(),
    phone_number: text("phone_number"),
    country: text("country"),
    date_of_birth: date("date_of_birth"),
    gender: text("gender"),
    password_hash: text("password_hash").notNull(),
    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow()
});

// Jobs table
export const jobs = pgTable("jobs", {
    id: uuid("id").primaryKey().defaultRandom(),
    user_id: uuid("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    company_name: text("company_name").notNull(),
    job_title: text("job_title").notNull(),
    category: text("category").notNull(),
    work_type: text("work_type").notNull(),
    location: text("location").notNull(),
    country: text("country").notNull(),
    experience: text("experience").notNull(),
    salary_min: integer("salary_min"),
    salary_max: integer("salary_max"),
    job_description: text("job_description").notNull(),
    skills: text("skills").array(),
    status: text("status").default("active").notNull(),
    application_deadline: date("application_deadline"),
    contact_email: text("contact_email").notNull(),
    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow()
}, (table) => ({
    userIdIdx: index("jobs_user_id_idx").on(table.user_id),
    categoryIdx: index("jobs_category_idx").on(table.category),
    countryIdx: index("jobs_country_idx").on(table.country),
    deadlineIdx: index("jobs_deadline_idx").on(table.application_deadline),
    statusIdx: index("jobs_status_idx").on(table.status),
}));

// Relations
export const userRelations = relations(users, ({ many }) => ({
    jobs: many(jobs)
}));

export const jobRelations = relations(jobs, ({ one }) => ({
    user: one(users, {
        fields: [jobs.user_id],
        references: [users.id],
    })
}));

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

export type Job = typeof jobs.$inferSelect
export type NewJob = typeof jobs.$inferInsert