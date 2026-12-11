import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

function formatCoffee(item: Coffee, showUnavailable = false): string {
  const name = item.name.padEnd(11, ' ')
  const type = item.type.padEnd(6, ' ')
  const status = showUnavailable && !item.available ? ' (หมด)' : ''
  return `${item.id}. ${name} ${type} ${item.price} บาท${status}`
}

// ==========================================
// ส่วนที่ 1: ฟังก์ชัน
// ==========================================
console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')
const menuCopy = [...initialMenu]

console.log('เมนูที่พร้อมขาย:')
for (const item of listAvailable(menuCopy)) {
  console.log(`  ${formatCoffee(item)}`)
}

console.log(`ค้นหา id 2: ${findCoffee(menuCopy, 2)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${findCoffee(menuCopy, 9)?.name ?? 'ไม่พบ'}`)

console.log(`ออร์เดอร์ [1, 2, 2]: ${orderTotal(menuCopy, [1, 2, 2])} บาท`)

try {
  orderTotal(menuCopy, [3])
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error)
  console.log(`ออร์เดอร์ [3]: ไม่สำเร็จ - ${msg}`)
}

try {
  orderTotal(menuCopy, [9])
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error)
  console.log(`ออร์เดอร์ [9]: ไม่สำเร็จ - ${msg}`)
}

const matcha: Coffee = { id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true }
addCoffee(menuCopy, matcha)
console.log('เพิ่ม Matcha: สำเร็จ')

try {
  addCoffee(menuCopy, matcha)
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error)
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${msg}`)
}

console.log(`ลบ id 1: ${removeCoffee(menuCopy, 1)} | ลบ id 1 ซ้ำ: ${removeCoffee(menuCopy, 1)}`)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
for (const item of menuCopy) {
  console.log(`  ${formatCoffee(item, true)}`)
}

console.log(`ราคาเฉลี่ย: ${averagePrice(menuCopy).toFixed(2)} บาท`)

// ==========================================
// ส่วนที่ 2: คลาส CoffeeMenu
// ==========================================
console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const shopMenu = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
for (const item of shopMenu.listAvailable()) {
  console.log(`  ${formatCoffee(item)}`)
}

console.log('เมนูแบบเย็น:')
for (const item of shopMenu.listByType('iced')) {
  console.log(`  ${formatCoffee(item)}`)
}

console.log(`ค้นหา id 4: ${shopMenu.findById(4)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${shopMenu.findById(9)?.name ?? 'ไม่พบ'}`)

console.log(`ออร์เดอร์ [2, 4, 4]: ${shopMenu.orderTotal([2, 4, 4])} บาท`)

try {
  shopMenu.orderTotal([3, 9])
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error)
  console.log(`ออร์เดอร์ [3, 9]: ไม่สำเร็จ - ${msg}`)
}

shopMenu.add(matcha)
console.log(`เพิ่ม Matcha: สำเร็จ มี ${shopMenu.count} เมนู`)

try {
  shopMenu.add(matcha)
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error)
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${msg}`)
}

console.log(`ลบ id 3: ${shopMenu.remove(3)} | ลบ id 3 ซ้ำ: ${shopMenu.remove(3)} | เหลือ ${shopMenu.count} เมนู`)

console.log(`ราคาเฉลี่ย: ${shopMenu.averagePrice().toFixed(2)} บาท`)

console.log(`initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`)