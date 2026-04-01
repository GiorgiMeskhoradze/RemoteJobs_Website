import { eq } from "drizzle-orm";
import { db } from "./index";
import { users, jobs, type NewUser, type NewJob } from "./schema";

// USER QUERIES
export const createUser = async (data: NewUser) => {
    const [user] = await db.insert(users).values(data).returning();
    return user;
}

export const getUserById = async(id: string) => {
    return db.query.users.findFirst({ where: eq(users.id, id) })
}

export const updateUser = async(id: string, data: Partial<NewUser>) => {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning()
    return user
}

// upsert = create or update
export const upsertUser = async (id: string, data: NewUser) => {
    const existingUser = await getUserById(id)
    if (existingUser) return updateUser(id, data)

        return createUser(data)
}

export const deleteUser = async (id: string) => {
    const [user] = await db.delete(users).where(eq(users.id, id)).returning()
    return user
}

// JOB QUERIES
export const createJob = async (data: NewJob) => {
    const [job] = await db.insert(jobs).values(data).returning();
    return job;
}

export const getJobById = async (id: string) => {
    return db.query.jobs.findFirst({ where: eq(jobs.id, id) })
}

export const getAllJobs = async () => {
    return db.query.jobs.findMany()
}

export const getJobsByUserId = async (userId: string) => {
    return db.query.jobs.findMany({ where: eq(jobs.user_id, userId) })
}

export const updateJob = async (id: string, data: Partial<NewJob>) => {
    const [job] = await db.update(jobs).set(data).where(eq(jobs.id, id)).returning()
    return job
}

export const deleteJob = async (id: string) => {
    const [job] = await db.delete(jobs).where(eq(jobs.id, id)).returning()
    return job
}