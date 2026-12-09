import test from 'node:test';
import assert from 'node:assert/strict';
import {initialData,createOrder,updateStock,updateStatus} from './store.js';
test('서버 가격으로 계산하고 옵션별 주문의 합계 수량만큼 재고 차감',()=>{const d=initialData();const before=d.menus[0].stock;const o=createOrder(d,{items:[{menuId:1,quantity:2,optionIds:['butter'],unitPrice:1},{menuId:1,quantity:1,optionIds:[]}]});assert.equal(o.total,12400);assert.equal(d.menus[0].stock,before-3);assert.equal(d.orders.length,1);});
test('합산 수량이 재고를 초과하면 변경 없이 거부',()=>{const d=initialData();const before=structuredClone(d);assert.throws(()=>createOrder(d,{items:[{menuId:1,quantity:10},{menuId:1,quantity:10}]}),/재고가 부족/);assert.deepEqual(d,before);});
test('잘못된 옵션, 수량과 품절 메뉴 주문 거부',()=>{for(const item of [{menuId:1,quantity:0},{menuId:1,quantity:1,optionIds:['unknown']},{menuId:1,quantity:1,optionIds:['jam','jam']},{menuId:6,quantity:1}])assert.throws(()=>createOrder(initialData(),{items:[item]}));});
test('재고 음수 및 상태 건너뛰기 거부',()=>{const d=initialData();assert.throws(()=>updateStock(d,6,-1));const o=createOrder(d,{items:[{menuId:1,quantity:1}]});assert.throws(()=>updateStatus(d,o.id,'완료'));updateStatus(d,o.id,'제조 중');updateStatus(d,o.id,'완료');assert.equal(o.status,'완료');assert.throws(()=>updateStatus(d,o.id,'접수'));});
