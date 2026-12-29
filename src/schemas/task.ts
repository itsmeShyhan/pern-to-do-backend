import {z} from "zod"; 
 
export const createTaskSchema = z.object({ 
  description: z.string(),
  completed: z.boolean().default(false)
});

export type taskInput = z.infer<typeof createTaskSchema>