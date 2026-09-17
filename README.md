# 🗂️ hanaro_first_hw — 게시판 DB 모델링

디지털하나路 8기 첫 번째 과제로 진행한 **게시판 서비스 데이터베이스 설계 및 Prisma 연동** 프로젝트입니다.

## 🛠 Tech Stack

<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white"/> <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"/> <img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white"/> <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white"/> <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white"/> <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white"/>

- Next.js 16 · React 19 · TypeScript
- Prisma 7 (MariaDB 어댑터) · MySQL 8.0 (Docker)
- Tailwind CSS 4 · Biome (포맷터)

## 📊 데이터 모델

```mermaid
erDiagram
    USER ||--o{ POST : writes
    USER ||--o{ COMMENT : writes
    USER ||--o{ POST_LIKE : likes
    CATEGORY ||--o{ POST : contains
    POST ||--o{ COMMENT : has
    POST ||--o{ POST_LIKE : receives

    USER {
        int id PK
        varchar email UK
        varchar name
        varchar passwd
        varchar image
        boolean isadmin
    }
    CATEGORY {
        int id PK
        varchar name UK
    }
    POST {
        int id PK
        int category_id FK
        int writer FK
        varchar title
        text content
        timestamp createdAt
        timestamp updatedAt
    }
    COMMENT {
        int id PK
        int post_id FK
        int writer FK
        varchar content
        timestamp createdAt
        timestamp updatedAt
    }
    POST_LIKE {
        int liker PK, FK
        int post_id PK, FK
    }
```

## 💡 설계 포인트

- **중복 좋아요 방지:** `post_like`는 (사용자, 게시글) 복합 기본키를 사용해 같은 사용자가 같은 글에 두 번 좋아요를 누를 수 없습니다.
- **연쇄 삭제:** 모든 외래키에 `onDelete: Cascade`를 적용했습니다. 사용자나 게시글이 삭제되면 관련 댓글과 좋아요도 함께 정리됩니다.
- **조회 성능:** 외래키 컬럼(`category_id`, `writer`, `post_id`)에 인덱스를 설계했습니다.
- **고유 제약:** 이메일과 카테고리 이름에 UNIQUE 제약을 두었습니다.
- **한글 검색 대비:** DB를 `utf8mb4`로 설정했습니다. 전문 검색 최소 토큰 길이(2)와 불용어 테이블(`StopWord`)도 지정했습니다.
- **시드 데이터:** `upsert`로 카테고리와 사용자를 만들고, 게시글을 중첩 생성합니다. 여러 번 실행해도 중복이 생기지 않습니다.

## 📁 구조

```
prisma/
  schema.prisma   # 데이터 모델 정의
  seed.ts         # 시드 데이터
lib/
  prisma.ts       # Prisma Client (MariaDB 어댑터)
  generated/      # prisma generate 결과물
app/              # Next.js App Router
docker-compose.yml  # 로컬 MySQL 8.0
```

## 🚀 실행 방법

```bash
# 1) 로컬 DB 실행 (MySQL 8.0, 포트 3308)
docker compose up -d

# 2) 의존성 설치
pnpm install

# 3) .env 작성
# DATABASE_URL, DATABASE_HOST, DATABASE_PORT, DATABASE_USER, DATABASE_PASSWORD, DATABASE_NAME

# 4) 스키마 반영, 클라이언트 생성, 시드 데이터 입력
pnpm db:push
pnpm db:gen
pnpm db:seed

# 5) 개발 서버 실행
pnpm dev
```
