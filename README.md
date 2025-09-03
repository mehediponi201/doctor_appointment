#  Doctor Appointment Management System (React)

Modern, responsive frontend for a doctor–patient appointment platform.  
Built with **React (Vite)**, **Tailwind CSS**, and **Axios**.  
Integrates with the provided REST API for authentication, doctor directory, and appointment management.

---

## ✨ Core Features

### 🔑 Authentication & Registration
- **/login** — Email, password + role (`DOCTOR` | `PATIENT`)  
- **/register** — Tabbed interface:  
  - **Patient**: `name, email, password, photo_url?`  
  - **Doctor**: `name, email, password, specialization, photo_url?`  
- Client-side validation & error states  

---

###  Patient Dashboard — `/patient/dashboard`
#### Doctor List (Paginated & Searchable)
- Doctor cards with **photo, name, specialization**  
- **Search by name** (real-time)  
- **Filter by specialization**  
- **Book Appointment** button  
- API-driven pagination  

#### Book Appointment
- Modal with **date picker** (`<input type="date">`)  
- Success toast/alert on booking  

#### My Appointments — `/patient/dashboard/appointments`
- **Filter by status**: `PENDING | COMPLETED | CANCELLED`  
- Appointment list with doctor info, date, and status  
- Cancel pending appointments (with confirmation)  

---

### Doctor Dashboard — `/doctor/dashboard`
#### Appointment List (Paginated)
- Complete view of patient appointments  
- Filters: **date** + **status**  
- Pagination support  

#### Appointment Management
- Mark appointments as **COMPLETED**  
- Mark appointments as **CANCELLED**  
- Confirmation dialogs to prevent mistakes  
- Real-time UI updates after status changes  

---

## 🧰 Tech Stack
- **React (Vite)**
- **Tailwind CSS**
- **Axios**
- **React Router DOM**
- *(Optional)* React Hook Form, Zod, React Query, Zustand/Redux Toolkit  

---

## 🔌 API Reference
**Base URL:** `https://appointment-manager-node.onrender.com/api/v1`

### Auth
- `POST /auth/login` → `{ email, password, role }`  
- `POST /auth/register/patient` → `{ name, email, password, photo_url? }`  
- `POST /auth/register/doctor` → `{ name, email, password, specialization, photo_url? }`  

### Specializations
- `GET /specializations` → `["Cardiologist","Dentist","Neurologist", ...]`  

### Doctors
- `GET /doctors?page=&limit=&search=&specialization=`  

### Appointments
- `POST /appointments` → `{ doctorId, date }`  
- `GET /appointments/patient?status=&page=`  
- `GET /appointments/doctor?status=&date=YYYY-MM-DD&page=`  
- `PATCH /appointments/update-status` → `{ status, appointment_id }`  
  - `status = COMPLETE | CANCELLED`  

---
### Install dependencies 
- npm install 

### Run the application 
- npm run dev  

### Live Link: https://ephemeral-alpaca-fa9a5e.netlify.app/