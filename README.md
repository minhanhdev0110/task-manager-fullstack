## Screenshots

Login Page:  
![Login](screenshots/login.png)

Dashboard:  
![Dashboard](screenshots/dashboard.png)

Task Modal:  
![Task Modal](screenshots/task-modal.png)

# Task Management App (Full Stack) / タスク管理アプリ（フルスタック）

---

## Overview / 概要
**English:**  
A full-stack Task Management App demonstrating CRUD operations, JWT authentication, and database design using NestJS, Next.js, Prisma, and PostgreSQL. This project is the main showcase of full-stack development skills.

**Japanese:**  
NestJS、Next.js、Prisma、PostgreSQLを使用したフルスタックタスク管理アプリ。CRUD操作、JWT認証、データベース設計を示すポートフォリオの主要プロジェクトです。

---

## Features / 機能
**English:**  
- User login with JWT authentication  
- Add, edit, delete, and view tasks  
- Dashboard UI with task list  
- Responsive design for desktop and mobile

**Japanese:**  
- JWT認証によるユーザーログイン  
- タスクの追加、編集、削除、表示  
- タスクリスト付きダッシュボードUI  
- デスクトップ・モバイル対応のレスポンシブデザイン

---

## Tech Stack / 使用技術
**Frontend:** Next.js, Tailwind CSS, TypeScript  
**Backend:** NestJS, Prisma, PostgreSQL, JWT  
**Other:** bcrypt, class-validator, class-transformer

---

## Screenshots / スクリーンショット
*(Add screenshots here)*

---

## Setup / セットアップ方法
**English:**  
1. Clone repository  
2. Install dependencies (`npm install`)  
3. Set environment variables in `.env` (DB URL, JWT secret)  
4. Run Prisma migration (`npx prisma migrate dev --name init`)  
5. Start backend (`npm run start:dev`)  
6. Start frontend (`npm run dev`)

**Japanese:**  
1. リポジトリをクローン  
2. 依存関係をインストール (`npm install`)  
3. `.env` に環境変数を設定（DB URL、JWT secret）  
4. Prismaマイグレーションを実行 (`npx prisma migrate dev --name init`)  
5. バックエンド起動 (`npm run start:dev`)  
6. フロントエンド起動 (`npm run dev`)

---

## API Documentation / API ドキュメント
**English:**  
- `POST /auth/login` – Login and receive JWT  
- `GET /tasks` – List tasks  
- `POST /tasks` – Create task  
- `PATCH /tasks/:id` – Update task  
- `DELETE /tasks/:id` – Delete task

**Japanese:**  
- `POST /auth/login` – JWT取得のためのログイン  
- `GET /tasks` – タスク一覧取得  
- `POST /tasks` – タスク作成  
- `PATCH /tasks/:id` – タスク更新  
- `DELETE /tasks/:id` – タスク削除

---

## Notes / 注意事項
- Portfolio-ready full-stack project  
- Clean, maintainable code  
- No drag-and-drop or Kanban features  
- Ready for deployment (Vercel frontend, Railway backend)

---

## Live Demo / デモ
[Add link if deployed]

---

## License / ライセンス
MIT