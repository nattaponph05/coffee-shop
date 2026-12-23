import { Hono } from 'hono'
import { coffeesRoute } from './routes/coffees.ts'

// ทุก endpoint อยู่ใต้ /api ส่วน route ของแต่ละ resource แยกไว้ใน routes/
export const app = new Hono().route('/api/coffees', coffeesRoute)

// ใช้กับ Hono RPC และการทดสอบ
export type AppType = typeof app
