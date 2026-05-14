# 🎓 Hệ thống Quản lý Giáo viên — MERN Stack

## Cấu trúc dự án
```
teacher-app/
├── backend/          # Express + MongoDB
│   ├── src/
│   │   ├── models/   # User, Teacher, TeacherPosition
│   │   ├── routes/   # /teachers, /teacher-positions
│   │   ├── controllers/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── frontend/         # React + Vite + Ant Design
    ├── src/
    │   ├── pages/    # TeachersPage, PositionsPage
    │   ├── components/ # TeacherDrawer, PositionDrawer
    │   ├── services/ # axios API calls
    │   └── App.jsx
    └── package.json
```

---

## ⚙️ Cài đặt và chạy

### Yêu cầu
- Node.js >= 18
- MongoDB đang chạy (local hoặc MongoDB Atlas)

---

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Sửa MONGODB_URI trong .env nếu dùng Atlas
npm run dev
```

Server chạy tại: `http://localhost:5000`

**API endpoints:**
| Method | Endpoint | Mô tả |
|--------|----------|--------|
| GET | /teachers?page=1&limit=10 | Danh sách giáo viên (phân trang) |
| POST | /teachers | Tạo giáo viên mới |
| GET | /teacher-positions | Danh sách vị trí công tác |
| POST | /teacher-positions | Tạo vị trí công tác mới |

---

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Mở trình duyệt: `http://localhost:3000`

---

### 3. Import dữ liệu mẫu (Mock data)

Tải mock data từ: https://github.com/khoatranpc/WEB/tree/mock-data-fullstack

Import vào MongoDB:
```bash
mongoimport --db teacher_management --collection users --file users.json --jsonArray
mongoimport --db teacher_management --collection teachers --file teachers.json --jsonArray
mongoimport --db teacher_management --collection teacherpositions --file teacherPositions.json --jsonArray
```

---

## 📋 API Request Body mẫu

### POST /teachers
```json
{
  "name": "Nguyễn Văn A",
  "email": "nguyenvana@example.com",
  "phoneNumber": "0901234567",
  "address": "Hà Nội",
  "identity": "012345678901",
  "dob": "1990-01-15",
  "startDate": "2020-09-01",
  "teacherPositions": [],
  "degrees": [
    {
      "type": "Thạc sĩ",
      "school": "ĐH Bách Khoa",
      "major": "Công nghệ thông tin",
      "year": 2015,
      "isGraduated": true
    }
  ]
}
```

### POST /teacher-positions
```json
{
  "name": "Giáo viên bộ môn",
  "code": "GVBM",
  "des": "Giảng dạy bộ môn chuyên ngành",
  "isActive": true
}
```
