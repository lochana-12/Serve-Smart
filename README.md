# 🍽️ Serve Smart – AI-Enhanced Real-Time Restaurant Ordering & Billing System

A modern full-stack restaurant ordering and billing system that enables customers to browse menu items, place digital orders, calculate bills instantly, and track order status in real time.

Built using **HTML, CSS, JavaScript, Node.js, Express.js, and MySQL**, Serve Smart simplifies restaurant operations while enhancing the customer experience with an **AI-inspired Nutrition Meter** that promotes healthier food choices.

---

## 📌 Project Overview

Serve Smart is designed to eliminate traditional paper-based ordering by providing a fast, responsive, and user-friendly digital ordering system.

Customers can browse categorized food items, add them to their cart, view the total bill with GST, place orders digitally, and monitor order status in real time.

The project follows a **REST API architecture** where the frontend communicates with a Node.js backend, which stores and retrieves data from a MySQL database.

One of the key highlights of this project is the **AI Nutrition Meter**, which analyzes the nutritional quality of the selected food items and provides health insights and smart recommendations.

---

# ✨ Features

### 🍴 Smart Digital Menu

- Browse food items by category
- Beautiful responsive UI
- Food images for every menu item
- Starters, Main Course, Desserts and Beverages

### 🛒 Smart Cart

- Increase/Decrease item quantity
- Remove items from cart
- Live bill calculation
- Automatic GST calculation

### 🪑 Table Management

- Select restaurant table
- Place table-specific orders
- Instant order confirmation

### 📦 Order Tracking

- Live order status
- Recently placed orders
- Auto-refresh every few seconds

### 🗄 Database Integration

- Stores menu items
- Stores customer orders
- Stores ordered items
- Updates order status

### 🤖 AI Nutrition Meter (Unique Feature)

Serve Smart introduces an AI-inspired Nutrition Meter that encourages healthier eating habits.

After customers add food items to the cart, the Nutrition Meter analyzes the complete order and displays:

- 🔥 Estimated Calories
- 💪 Protein Level
- 🥗 Fat Level
- ❤️ Healthy Score
- ⚠ Health Warnings
- 🥬 Smart Food Recommendations

### Example

```
Today's Meal

Calories      ███████░░

Protein       █████░░░

Fat           ████████░

Healthy Score

78%

⚠ Your meal contains high sugar.

🥗 Consider adding a Green Salad.
```

This feature makes Serve Smart more than just an ordering system—it also promotes healthy food choices and improves the dining experience.

---

# 🏗 Project Structure

```
Serve-Smart/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   ├── server.js
│   ├── db.sql
│   └── menu_additions.sql
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
└── README.md
```

---

# 💻 Technologies Used

| Layer | Technology |
|--------|------------|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL |
| API | REST API |
| Version Control | Git |
| Repository | GitHub |

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/lochana-12/Serve-Smart.git
```

```
cd Serve-Smart
```

---

## Backend Setup

Move into backend folder

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=servesmart
DB_PORT=3306
```

Import the database

```bash
mysql -u root -p < db.sql
```

Run the backend

```bash
node server.js
```

Server runs at

```
http://localhost:3000
```

---

## Frontend

Open

```
frontend/index.html
```

or use Live Server.

---

# 📡 REST API Endpoints

## Menu

| Method | Endpoint |
|---------|----------|
| GET | /api/menu |
| POST | /api/menu |
| PUT | /api/menu/:id |
| DELETE | /api/menu/:id |

---

## Orders

| Method | Endpoint |
|---------|----------|
| GET | /api/orders |
| POST | /api/orders |
| PUT | /api/orders/:id |
| DELETE | /api/orders/:id |

---

# 🗄 Database Tables

## Menu

- id
- name
- category
- price
- description
- image_url
- availability

---

## Orders

- id
- table_number
- total_amount
- status
- created_at

---

## Order Items

- id
- order_id
- menu_id
- quantity
- price

---

# 🔄 Order Workflow

```
Customer

↓

Browse Menu

↓

Select Food

↓

Add to Cart

↓

AI Nutrition Analysis

↓

Select Table

↓

Place Order

↓

Backend API

↓

MySQL Database

↓

Kitchen

↓

Order Status Updated
```

---

# 📈 Project Highlights

- Full Stack Restaurant Management System
- Responsive User Interface
- RESTful API Architecture
- Real-Time Order Tracking
- MySQL Database Integration
- Automatic Bill Calculation
- AI-inspired Nutrition Meter
- Health Recommendation System
- Modular Backend Architecture
- Easy to Scale and Maintain

---

# 🚀 Future Enhancements

- QR Code Ordering
- Online Payment Gateway
- Customer Login System
- Admin Dashboard
- Chef Dashboard
- Inventory Management
- AI Food Recommendation Engine
- Personalized Meal Suggestions
- Order Analytics Dashboard
- Customer Feedback System

---

# 🔐 Security

- Environment variables stored in `.env`
- Parameterized SQL queries
- Modular backend architecture
- REST API validation
- Secure database connectivity

---

# 🐞 Troubleshooting

### Database Connection Error

- Ensure MySQL is running
- Verify `.env` credentials
- Create the database

```sql
CREATE DATABASE servesmart;
```

---

### Module Not Found

```bash
npm install
```

---

### Port Already In Use

Change the port inside

```
.env
```

or terminate the existing process.

---

# 👩‍💻 Author

**Lochana Vasamsetti**

B.Tech – Information Technology

Vishnu Institute of Technology- VITB

GitHub:
https://github.com/lochana-12

---

# ⭐ If you like this project

Please consider giving it a ⭐ on GitHub!

---

---

**Serve Smart – Making Restaurant Ordering Faster, Smarter, and Healthier 🍽️**
