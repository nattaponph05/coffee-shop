import { describe, it, expect } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.ts'

describe('CoffeeService (in-memory)', () => {
  it('รับข้อมูลเริ่มต้นผ่าน constructor และกำหนด id ให้อัตโนมัติเริ่มที่ 1', async () => {
    const service = new CoffeeService([
      {
        name: 'Espresso',
        price: 50,
        type: 'hot',
        description: 'เข้มข้น',
        available: true,
      },
      {
        name: 'Latte',
        price: 70,
        type: 'iced',
        description: 'นุ่มละมุน',
        available: true,
      },
    ])

    expect(await service.findAll()).toEqual([
      {
        id: 1,
        name: 'Espresso',
        price: 50,
        type: 'hot',
        description: 'เข้มข้น',
        available: true,
      },
      {
        id: 2,
        name: 'Latte',
        price: 70,
        type: 'iced',
        description: 'นุ่มละมุน',
        available: true,
      },
    ])
  })

  it('create แล้ว findById เจอ', async () => {
    const service = new CoffeeService()
    const created = await service.create({
      name: 'Mocha',
      price: 75,
      type: 'frappe',
      description: 'มอคค่าปั่น',
      available: true,
    })

    expect(created.id).toBe(1)
    expect(await service.findById(created.id)).toEqual(created)
  })

  it('update เปลี่ยนเฉพาะฟิลด์ที่ส่งมา รวมถึงแก้ available เป็น false และ price เป็น 0 ได้', async () => {
    const service = new CoffeeService([
      {
        name: 'Americano',
        price: 55,
        type: 'iced',
        description: 'อเมริกาโน่เย็น',
        available: true,
      },
    ])

    const updated = await service.update(1, { available: false, price: 0 })
    expect(updated).toEqual({
      id: 1,
      name: 'Americano',
      price: 0,
      type: 'iced',
      description: 'อเมริกาโน่เย็น',
      available: false,
    })
  })

  it('update และ findById id ที่ไม่มีได้ undefined', async () => {
    const service = new CoffeeService([
      {
        name: 'Espresso',
        price: 50,
        type: 'hot',
        description: 'เข้มข้น',
        available: true,
      },
    ])

    expect(await service.findById(99)).toBeUndefined()
    expect(await service.update(99, { price: 60 })).toBeUndefined()
  })

  it('remove คืน true เมื่อลบได้ และลบซ้ำคืน false', async () => {
    const service = new CoffeeService([
      {
        name: 'Latte',
        price: 70,
        type: 'iced',
        description: 'ลาเต้เย็น',
        available: true,
      },
    ])

    expect(await service.remove(1)).toBe(true)
    expect(await service.remove(1)).toBe(false)
  })
})
