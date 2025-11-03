# NNPTUD Final — Role-based demo (fake auth)

**Họ tên:** Bùi Quang Trung  
**MSSV:** 2011063300

## Mô tả
Project demo với các model: User, Role, Product, Category.  
Phân quyền sử dụng **fake auth** (gắn cứng role trong middleware) để dễ test nhanh:
- Thay đổi role trong `src/middlewares/auth.js` tại `req.user` để thử quyền USER / MOD / ADMIN.

Toàn bộ responses sử dụng `Response.success(res, data, message)` và `Response.error(res, status, message)`.

## Chạy nhanh
1. `npm install`
2. Tạo `.env` từ `.env.example`, chỉnh `MONGODB_URI` nếu cần.
3. `npm run dev`
4. Test API ví dụ:
   - GET `/api/products` (view: USER,MOD,ADMIN)
   - POST `/api/products` (create: MOD,ADMIN)
   - DELETE `/api/products/:id` (delete: ADMIN only)

## Fake auth (quick testing)
Open `src/middlewares/auth.js`, set desired role, e.g.:
```js
req.user = { username: 'demo', role: 'MOD' };
```

## Endpoints summary (products/categories)
Products: `/api/products` (CRUD, soft delete)  
Categories: `/api/categories` (CRUD, soft delete)

## Nộp bài
- Push repo lên GitHub (public/main) và nộp link.
