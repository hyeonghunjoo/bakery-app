# 오븐 베이커리 주문 앱

React + Vite / Express / PostgreSQL 기반 주문 앱입니다. 인증 및 결제 기능은 포함하지 않습니다.

## 실행

Node.js 24 이상을 사용합니다.

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

주문: http://localhost:5173/#order

관리: http://localhost:5173/#manage

API: http://localhost:8080/api/health

## 기능

- 8종 메뉴, 분류 필터, 데우기·버터·잼 옵션
- 장바구니 수량 변경, 주문 금액 계산, 주문 번호 표시
- 주문 시 서버에서 가격 및 재고 검증, 재고 차감
- 관리자 재고 증감, 품절·재고 주의 표시
- 접수 → 제조 중 → 완료 상태 전환
- 한국 시간 기준 오늘 주문·매출, 접수·제조 중 건수
- 10초 간격 메뉴 및 주문 갱신

## 데이터

DATABASE_URL이 없으면 server/data/store.json에 저장합니다. 서버 재시작 후에도 유지됩니다. 로컬 저장 방식은 서버 프로세스 한 개로 실행하세요.

PostgreSQL을 사용하려면 .env에 DATABASE_URL을 입력하세요. 필요하면 DATABASE_SSL=true를 설정하세요. 서버 시작 시 bakery_state 테이블을 만들고 초기 메뉴를 저장합니다. 주문·재고 변경은 트랜잭션과 행 잠금으로 처리합니다. 초기 구현은 전체 상태를 JSONB 한 행으로 저장합니다.

## 검사 및 운영 실행

```powershell
npm test
npm run build
npm start
```

빌드 후 http://localhost:8080 에서 프런트와 API를 함께 제공합니다.

Render에서는 Build Command를 `npm install && npm run build`, Start Command를 `npm start`로 설정하고 PostgreSQL의 DATABASE_URL을 환경변수에 입력합니다. 로컬 파일 저장은 Render 재배포 시 유지되지 않으므로 배포 환경에는 PostgreSQL을 사용하세요.

인증을 제외한 학습용 앱이므로 관리 API에 접근 제한은 없습니다. 메뉴 이미지는 이모지로 구성했습니다. 외부 이미지 파일은 필요하지 않습니다.
