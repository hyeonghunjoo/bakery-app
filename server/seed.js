export const menus = [
  {id:1,name:'버터 크루아상',english:'Butter Croissant',category:'페이스트리',price:3800,stock:16,icon:'🥐',color:'#ead3ac',description:'겹겹이 쌓인 결에 버터의 풍미를 담았습니다.',badge:'BEST'},
  {id:2,name:'소금빵',english:'Salt Butter Roll',category:'시그니처',price:2800,stock:24,icon:'🥖',color:'#e6caa5',description:'바삭한 바닥, 촉촉한 속. 소금으로 더한 한 끗.',badge:'SIGNATURE'},
  {id:3,name:'뺑 오 쇼콜라',english:'Pain au Chocolat',category:'페이스트리',price:4200,stock:9,icon:'🍫',color:'#d9bda7',description:'버터 페이스트리 사이로 진한 초콜릿이 녹아듭니다.'},
  {id:4,name:'플레인 사워도우',english:'Plain Sourdough',category:'식사빵',price:6500,stock:7,icon:'🍞',color:'#dbcdb5',description:'천천히 발효해 깊은 맛을 낸 매일의 식사빵.'},
  {id:5,name:'블루베리 머핀',english:'Blueberry Muffin',category:'디저트',price:3500,stock:4,icon:'🧁',color:'#d7cedc',description:'블루베리가 콕콕, 부드럽게 구워낸 머핀.'},
  {id:6,name:'시나몬 롤',english:'Cinnamon Roll',category:'디저트',price:4500,stock:0,icon:'🍥',color:'#dec3ad',description:'시나몬 향과 크림치즈 아이싱의 조화.'},
  {id:7,name:'올리브 치아바타',english:'Olive Ciabatta',category:'식사빵',price:4800,stock:8,icon:'🫓',color:'#ced0b8',description:'쫄깃한 반죽에 담은 올리브의 짭조름함.'},
  {id:8,name:'클래식 스콘',english:'Classic Scone',category:'디저트',price:3200,stock:12,icon:'🍪',color:'#e4d5b9',description:'겉은 포슬포슬, 속은 촉촉한 버터 스콘.'}
];
export const options = [{id:'warm',name:'따뜻하게 데우기',price:0},{id:'butter',name:'버터 추가',price:500},{id:'jam',name:'딸기잼 추가',price:500}];
export const initialData = () => ({ menus:structuredClone(menus), options:structuredClone(options), orders:[], nextOrder:1 });
