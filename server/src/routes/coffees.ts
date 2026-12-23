import { Hono } from 'hono'
import {
  CoffeeService,
  type CoffeeRepository,
  type NewCoffee,
} from '../services/CoffeeService.ts'

// Model: service ที่ดูแลข้อมูลเมนูกาแฟ (สร้างครั้งเดียว ใช้ร่วมกันทุก request)
const coffeeService: CoffeeRepository = new CoffeeService([
  {
    name: 'Espresso',
    price: 50,
    type: 'hot',
    description: 'เอสเพรสโซ่ร้อนเข้มข้น',
    available: true,
  },
  {
    name: 'Latte',
    price: 70,
    type: 'iced',
    description: 'ลาเต้เย็นผสมนมสดรสนุ่ม',
    available: true,
  },
  {
    name: 'Mocha',
    price: 75,
    type: 'frappe',
    description: 'มอคค่าปั่นเข้มข้นผสมโกโก้',
    available: true,
  },
])

// Controller: รับ request ตรวจ input เรียก service แล้วตอบ JSON
export const coffeesRoute = new Hono()
  .get('/', async (c) => {
    return c.json(await coffeeService.findAll())
  })

  .get('/:id', async (c) => {
    const coffee = await coffeeService.findById(Number(c.req.param('id')))
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })

  .post('/', async (c) => {
    const body = await c.req.json<Partial<NewCoffee>>()
    if (!body.name || typeof body.price !== 'number' || !body.type) {
      return c.json({ error: 'กรุณาส่ง name, price และ type ให้ครบ' }, 400)
    }

    const coffee = await coffeeService.create({
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    })
    return c.json(coffee, 201)
  })

  .patch('/:id', async (c) => {
    const body = await c.req.json<Partial<NewCoffee>>()
    const coffee = await coffeeService.update(Number(c.req.param('id')), body)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })

  .delete('/:id', async (c) => {
    const deleted = await coffeeService.remove(Number(c.req.param('id')))
    if (!deleted) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.body(null, 204)
  })
