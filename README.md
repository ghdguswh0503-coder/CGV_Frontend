# 🎬 CGV 영화 예매 웹 서비스

CGV를 모티브로 한 영화 예매 웹 애플리케이션입니다.
영화 탐색부터 좌석 선택, 예매 확인·취소까지의 사용자 흐름과, 영화·상영 일정·극장·공지사항을 관리하는 관리자 화면을 제공합니다.

> 학습 목적의 프로젝트이며 CJ CGV와 관련이 없습니다.

---

## 목차

1. [제품 개요](#1-제품-개요)
2. [기술 스택](#2-기술-스택)
3. [주요 기능](#3-주요-기능)
4. [화면 구성](#4-화면-구성)
5. [API 명세](#5-api-명세)
6. [데이터 모델](#6-데이터-모델)
7. [실행 방법](#7-실행-방법)
8. [알려진 제한사항](#8-알려진-제한사항)
9. [향후 과제](#9-향후-과제)

---

## 1. 제품 개요

### 목표

- 영화 선택 → 극장·시간 선택 → 좌석 선택 → 예매 확인까지 끊김 없는 예매 경험 제공
- 관리자가 영화, 상영 일정, 극장, 공지사항을 웹에서 직접 관리
- PC · 태블릿 · 모바일 화면 대응

### 사용자

| 사용자 | 하는 일 |
|---|---|
| 방문자 | 영화·극장·스토어·공지사항 조회, 영화 검색, 회원가입 |
| 회원 | 로그인, 좌석 예매, 예매 내역 확인 및 취소 |
| 관리자 | 영화·상영 일정 등록/수정, 극장 관리, 공지사항 관리 |

### 예매 흐름

```mermaid
flowchart LR
    A[로그인] --> B[영화 선택]
    B --> C[지역 · 극장]
    C --> D[상영관]
    D --> E[날짜 · 시간]
    E --> F[인원 · 좌석]
    F --> G[예매 완료]
    G --> H[예매 내역 확인 / 취소]
```

---

## 2. 기술 스택

| 구분 | 사용 기술 |
|---|---|
| Frontend | React 19, React Router 7, Axios, Swiper, Font Awesome, SCSS/CSS |
| Backend | Node.js, Express 5, bcrypt, JSON Web Token, CORS |
| Database | MySQL / MariaDB |
| 빌드 | Create React App (react-scripts 5) |

```mermaid
flowchart LR
    U[브라우저<br/>React :3000] -- REST / JSON --> S[Express 서버<br/>:9070]
    S --> D[(MySQL<br/>cgv)]
```

---

## 3. 주요 기능

### 메인

- **영화 슬라이드**: 예매 인원순 상위 10편, 실관람평 · 예매율 · 누적관객수 표시, 바로 예매
- **ICE CON**: 스포츠 · 콘서트 · 뮤지컬 콘텐츠 소개
- **스토어 · 프리미엄관**: 인기 상품 흐름 배너, 특별관 소개
- **공지사항**: 최신 공지 자동 롤링

> 실관람평과 누적관객수는 `movie_stats` 테이블의 **무작위 샘플 값**입니다.

### 영화 · 검색

- 전체 영화 목록과 더보기 (12편 단위)
- 제목 검색 (띄어쓰기, 대소문자 무시)

### 예매

- 영화 → 지역 → 극장 → 상영관 → 날짜 → 시간 순서의 단계별 선택
- 인원 구분: 성인 · 청소년 · 우대 · 경로
- 좌석 배치 A~H열 × 1~9번, 한 번에 최대 8석
- 이미 예약된 좌석은 선택 불가, 서버에서 중복 예약을 다시 확인 (`409`)
- 예매 내역 확인 및 취소

### 회원

- 회원가입, 로그인 (비밀번호는 bcrypt 해시로 저장, 로그인 시 JWT 발급)

### 극장 · 스토어 · 공지사항

- 9개 지역별 극장 목록, 특별관 안내
- 매점 상품 목록
- 공지사항 목록 · 제목 검색 · 페이지네이션 · 상세(조회수 증가)

### 관리자

| 메뉴 | 기능 |
|---|---|
| 인증 | 사원번호 로그인, 권한 요청(계정 생성) |
| 영화 관리 | 목록 · 검색, 등록/수정, 상영관 × 날짜 × 시간 조합으로 상영 일정 생성 |
| 극장 관리 | 목록 · 검색, 등록/수정/삭제 |
| 공지 관리 | 목록 · 검색, 등록/수정/삭제 |

---

## 4. 화면 구성

개발 서버 기준 기본 경로는 `/cgvbuild` 입니다.

| 경로 | 화면 |
|---|---|
| `/` | 메인 |
| `/movies` | 전체 영화 |
| `/search` | 검색 결과 |
| `/tickets` | 예매 |
| `/ticketinfo` | 예매 내역 |
| `/theaters`, `/theaters/special` | 전체 극장, 특별관 |
| `/store` | 스토어 |
| `/notice`, `/notice/:n_no` | 공지사항 목록, 상세 |
| `/login`, `/join`, `/nonmember` | 로그인, 회원가입, 비회원 예매 |
| `/admin`, `/admin/request` | 관리자 로그인, 권한 요청 |
| `/admin/moviemanage` | 영화 관리 |
| `/admin/theatermanage` | 극장 관리 |
| `/admin/noticeManage` | 공지사항 관리 |

---

## 5. API 명세

Base URL: `http://localhost:9070`

### 회원 · 관리자 인증

| Method | Endpoint | 설명 |
|---|---|---|
| POST | `/register` | 회원가입 |
| POST | `/login` | 회원 로그인 |
| POST | `/adminrequest` | 관리자 계정 생성 |
| POST | `/adminlogin` | 관리자 로그인 |

### 영화 · 상영

| Method | Endpoint | 설명 |
|---|---|---|
| GET | `/movies` | 예매 화면용 영화 목록 |
| GET | `/movie` | 영화 전체 정보 목록 |
| GET | `/movie/stats` | 영화별 평점 · 누적관객수 |
| GET | `/movie/:no` | 영화 상세 및 상영 일정 |
| POST | `/movie` | 영화 · 상영 일정 등록 (트랜잭션) |
| PUT | `/movie/:no` | 영화 · 상영 일정 수정 (트랜잭션) |
| GET | `/screenings?movie_no=&auditorium_no=` | 상영 일정 조회 |

### 지역 · 극장 · 상영관

| Method | Endpoint | 설명 |
|---|---|---|
| GET | `/regions` | 지역 목록 |
| GET | `/theater` | 지역 및 전체 극장 목록 |
| GET | `/theaters/:region_no` | 지역별 극장 |
| GET | `/auditoriums/:theater_no` | 극장별 상영관 |
| GET | `/theater/:theater_no/auditorium` | 극장별 상영관 (관리자) |
| POST | `/theater` | 극장 등록 |
| PUT · DELETE | `/theater/:id` | 극장 수정 · 삭제 |

### 예매

| Method | Endpoint | 설명 |
|---|---|---|
| POST | `/bookings` | 예매 등록 |
| GET | `/bookings/:user_id` | 회원 예매 내역 |
| GET | `/bookings/seats/:screening_no` | 예약된 좌석 |
| DELETE | `/bookings/:booking_no` | 예매 취소 |

### 공지사항 · 스토어

| Method | Endpoint | 설명 |
|---|---|---|
| GET · POST | `/notice` | 목록 · 등록 |
| GET · PUT · DELETE | `/notice/:n_no` | 상세 · 수정 · 삭제 |
| GET | `/store` | 매점 상품 목록 |

---

## 6. 데이터 모델

데이터베이스 이름은 `cgv` 입니다. 아래는 서버와 화면 코드에서 사용하는 컬럼 기준입니다.

```mermaid
erDiagram
    region ||--o{ theater : has
    theater ||--o{ auditorium : has
    auditorium ||--o{ screening : hosts
    movie ||--o{ screening : scheduled
    screening ||--o{ booking : reserved
    user ||--o{ booking : makes
    movie ||--o| movie_stats : has
```

| 테이블 | 주요 컬럼 |
|---|---|
| `user` | user_id, username, password, email, phone, user_bd |
| `admin` | no, id, name, password |
| `movie` | no, movie_title, movie_poster, movie_synopsis, movie_genre, movie_runtime, movie_rating, movie_release, movie_status |
| `movie_stats` | movie_no, score, audience |
| `region` | region_no, region_name |
| `theater` | theater_no, region_no, theater_name, theater_address, theater_tel |
| `auditorium` | auditorium_no, theater_no, auditorium_name, auditorium_type |
| `screening` | screening_no, auditorium_no, movie_no, screening_date, screening_time |
| `booking` | booking_no, ticket_no, screening_no, booking_date, people_count, seat_no, user_id |
| `notice` | n_no, n_title, n_content, n_date, n_hit |
| `store` | store_no, store_name, store_img, store_info, store_price |

---

## 7. 실행 방법

### 사전 준비

- Node.js, npm
- MySQL 또는 MariaDB
- `cgv` 데이터베이스와 [데이터 모델](#6-데이터-모델)의 테이블

> 저장소에는 `movie_stats` 생성 스크립트([movie_stats.sql](movie_stats.sql))만 있습니다. 나머지 테이블은 직접 만들어야 하며, `booking.ticket_no`는 DB에서 자동 생성되도록 설정해야 합니다.

### 설치

```bash
npm install
npm install --no-save express cors mysql bcrypt jsonwebtoken
```

### 데이터베이스 연결

`server.js`의 기본 설정은 다음과 같습니다. 환경에 맞게 수정하세요.

```js
host: 'localhost',
user: 'root',
password: '',
database: 'cgv'
```

### 실행

터미널 두 개에서 각각 실행합니다.

```bash
node server.js   # API 서버  http://localhost:9070
```

```bash
npm start        # 화면      http://localhost:3000/cgvbuild
```

---

## 8. 알려진 제한사항

**보안** (로컬 학습용이며, 그대로 배포하면 안 됩니다)

- 발급한 JWT를 서버에서 검증하지 않아 관리자 API와 예매 API를 누구나 호출할 수 있습니다.
- 관리자 화면에 접근 제한이 없고, 관리자 계정은 승인 절차 없이 생성됩니다.
- JWT 비밀키와 DB 접속 정보가 코드에 고정되어 있습니다.

**기능**

- 비밀번호 확인 값이 달라도 회원가입이 진행됩니다.
- 극장 관리 화면에서 주소와 전화번호가 표시되지 않습니다. (`GET /theater` 응답에 없음)
- 포스터는 파일명만 저장됩니다. 이미지는 `public/images/movieposter/`에 직접 넣어야 합니다.
- 영화를 수정하면 기존 상영 일정을 삭제 후 다시 만들기 때문에, 이미 예매된 건에 영향이 있을 수 있습니다.
- 영화 삭제 버튼은 동작하지 않습니다.
- 비회원 예매, 간편 로그인, 아이디 중복확인, 아이디/비밀번호 찾기, 굿즈/영화관람권은 화면만 있거나 미구현입니다.
- 결제와 인원 구분별 요금은 없습니다.

---

## 9. 향후 과제

- [ ] JWT 인증 미들웨어와 관리자 라우트 보호
- [ ] 환경 변수(`.env`)로 비밀키 · DB 설정 · API 주소 분리
- [ ] 전체 DB 스키마 및 초기 데이터 SQL 제공
- [ ] 회원가입 비밀번호 확인, 아이디 중복확인
- [ ] 극장 관리 주소 · 전화번호 표시 수정
- [ ] 포스터 파일 업로드
- [ ] 영화 삭제, 비회원 예매, 결제 기능
