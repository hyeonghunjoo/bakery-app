import { initialData } from './seed.js';
export class AppError extends Error { constructor(message,status=400){super(message);this.status=status;} }
export function createOrder(data,input){
  if(!Array.isArray(input.items)||!input.items.length||input.items.length>100) throw new AppError('장바구니를 확인해 주세요.');
  const needed=new Map();
  const items=input.items.map(item=>{
    const menu=data.menus.find(m=>m.id===item.menuId);
    if(!menu||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>99) throw new AppError('메뉴와 수량을 확인해 주세요.');
    const ids=item.optionIds??[];
    if(!Array.isArray(ids)||new Set(ids).size!==ids.length) throw new AppError('옵션을 확인해 주세요.');
    const options=ids.map(id=>{const option=data.options.find(o=>o.id===id);if(!option)throw new AppError('옵션을 확인해 주세요.');return {...option};});
    needed.set(menu.id,(needed.get(menu.id)||0)+item.quantity);
    return {menuId:menu.id,name:menu.name,quantity:item.quantity,options,unitPrice:menu.price+options.reduce((sum,o)=>sum+o.price,0)};
  });
  for(const [id,quantity] of needed){const menu=data.menus.find(m=>m.id===id);if(menu.stock<quantity)throw new AppError(`${menu.name}의 재고가 부족합니다. 남은 수량: ${menu.stock}개`,409);}
  for(const [id,quantity] of needed)data.menus.find(m=>m.id===id).stock-=quantity;
  const order={id:data.nextOrder++,createdAt:new Date().toISOString(),status:'접수',items,total:items.reduce((sum,item)=>sum+item.unitPrice*item.quantity,0)};
  data.orders.unshift(order);return order;
}
export function updateStock(data,id,delta){
  const menu=data.menus.find(m=>m.id===id);
  if(!menu)throw new AppError('메뉴가 없습니다.',404);
  if(!Number.isInteger(delta)||Math.abs(delta)>100||delta===0)throw new AppError('재고 변경 수량을 확인해 주세요.');
  if(menu.stock+delta<0)throw new AppError('재고는 0개 미만으로 변경할 수 없습니다.',409);
  menu.stock+=delta;return menu;
}
export function updateStatus(data,id,status){
  const order=data.orders.find(o=>o.id===id);
  if(!order)throw new AppError('주문이 없습니다.',404);
  const next={'접수':'제조 중','제조 중':'완료'};
  if(next[order.status]!==status)throw new AppError('주문 상태를 다시 확인해 주세요.',409);
  order.status=status;return order;
}
export { initialData };
