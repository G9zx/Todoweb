# 🚀 คู่มือการ Deploy บน Vercel

## การเปลี่ยนแปลงที่ทำไป

### 1. เพิ่มไฟล์ `vercel.json`
ไฟล์ configuration สำหรับ Vercel ที่บอกว่าจะ build และ route อย่างไร

### 2. แก้ไข `app.py`
- **เปลี่ยนจาก SQLite เป็น In-Memory Storage**
  - เหตุผล: Vercel เป็น serverless platform ไม่มี persistent file storage
  - ข้อจำกัด: ข้อมูลจะหายเมื่อ serverless function restart (ประมาณ 5-10 นาทีที่ไม่มีการใช้งาน)

### 3. สำหรับ Production แนะนำให้ใช้ Database จริง
- **Vercel Postgres** (แนะนำ) - ฟรี 256 MB
- **Vercel KV** (Redis) - เหมาะสำหรับ cache และข้อมูลชั่วคราว
- **MongoDB Atlas** - ฟรี 512 MB
- **Supabase** - ฟรี 500 MB + PostgreSQL + Auth

## 📋 ขั้นตอนการ Deploy บน Vercel

### ขั้นตอนที่ 1: เข้า Vercel
1. ไปที่ [vercel.com](https://vercel.com)
2. Sign up หรือ Login (แนะนำใช้ GitHub account)

### ขั้นตอนที่ 2: Import Project
1. คลิก **"Add New..."** → **"Project"**
2. เลือก **"Import Git Repository"**
3. เลือก repository: `G9zx/Todoweb`
4. คลิก **"Import"**

### ขั้นตอนที่ 3: Configure Project (ไม่ต้องเปลี่ยนอะไร)
- **Framework Preset**: Other
- **Root Directory**: ./
- **Build Command**: (ว่างไว้)
- **Output Directory**: (ว่างไว้)

### ขั้นตอนที่ 4: Deploy
1. คลิก **"Deploy"**
2. รอสักครู่ (ประมาณ 1-2 นาที)
3. เมื่อเสร็จจะได้ URL เช่น `https://todoweb-xxx.vercel.app`

## ✅ ตรวจสอบการทำงาน

เมื่อ deploy สำเร็จ เว็บควรทำงานได้ปกติ:
- เพิ่มรายการได้
- แก้ไขรายการได้
- ลบรายการได้
- ทำเครื่องหมายเสร็จสิ้นได้

**หมายเหตุ:** ข้อมูลจะหายเมื่อไม่มีการใช้งานสักพัก (5-10 นาที) นี่เป็นข้อจำกัดของ in-memory storage

## 🔄 Update การ Deploy

ทุกครั้งที่ push code ใหม่ขึ้น GitHub:
```bash
git add .
git commit -m "your message"
git push origin main
```

Vercel จะ auto-deploy ให้อัตโนมัติ!

## 🗄️ หากต้องการใช้ Database จริง

### แนะนำ: Vercel Postgres (ง่ายที่สุด)

1. ไปที่ Vercel Dashboard → เลือก Project
2. ไปที่ tab **"Storage"**
3. คลิก **"Create Database"** → เลือก **"Postgres"**
4. ทำตาม wizard
5. Copy connection string
6. แก้ไข `app.py` ให้ใช้ PostgreSQL แทน in-memory storage

### ติดตั้ง dependencies เพิ่ม:
```txt
# เพิ่มใน requirements.txt
Flask==3.0.0
Werkzeug==3.0.1
psycopg2-binary==2.9.9
python-dotenv==1.0.0
```

## 🆘 แก้ปัญหา

### ปัญหา: "Internal Server Error"
- ดู logs ใน Vercel Dashboard → Project → Deployments → คลิกที่ deployment → View Function Logs

### ปัญหา: "404 Not Found"
- ตรวจสอบว่า `vercel.json` อยู่ใน root directory
- ตรวจสอบ routes configuration

### ปัญหา: ข้อมูลหายบ่อย
- นี่เป็นพฤติกรรมปกติของ in-memory storage
- แนะนำให้ใช้ database จริงแทน (ดูด้านบน)

## 📚 Resources
- [Vercel Python Documentation](https://vercel.com/docs/functions/runtimes/python)
- [Vercel Postgres Documentation](https://vercel.com/docs/storage/vercel-postgres)
- [Flask Documentation](https://flask.palletsprojects.com/)

---

สร้างโดย: Cline AI Assistant
วันที่: 15 มิถุนายน 2026
