#  Laundry Order Management System (AI-First Project)

  Overview

This project is a simple Laundry Order Management System built using Node.js and Express.
It allows a dry cleaning store to:

* Create orders
* Track order status
* Calculate billing
* View dashboard analytics

The project focuses on **fast execution using AI tools** while keeping the system simple and functional.



# Setup Instructions

# 1. Install Dependencies

```bash
npm install express uuid
```

# 2. Run the Server

```bash
node index.js
```

# 3. Open in Browser

```
http://localhost:3000
```

---

# Features Implemented

 1. Create Order

* Customer Name
* Phone Number
* Garments (Shirt, Pants, Saree)
* Quantity per garment
* Price per item (hardcoded)

 Output:

* Total bill amount
* Unique Order ID

---

# 2. Order Status Management

Each order follows lifecycle:

* RECEIVED
* PROCESSING
* READY
* DELIVERED

👉 Status can be updated via API or UI buttons.

---

# 3. View Orders

* View all orders
* Filter by:

  * Status
  * Customer name / phone



# 4. Dashboard

Returns:

* Total orders
* Total revenue
* Orders per status



#  AI Usage Report

# Tools Used

* ChatGPT (primary development tool)

---

# Sample Prompts

* "Create a Node.js API for laundry order management"
* "Add order status update functionality"
* "Implement filtering by status and customer name"
* "Create dashboard API with revenue calculation"
* "Fix frontend not working with backend"

---

# Where AI Helped

* Generated initial backend structure
* Designed API endpoints
* Helped with filtering and dashboard logic
* Assisted in frontend integration

---

# What AI Got Wrong

* Missing error handling in some APIs
* Incorrect frontend API calls initially
* Incomplete validation logic

---

# Improvements Done

* Added proper input validation
* Fixed API error handling
* Improved filtering logic
* Simplified code structure
* Ensured all assignment requirements are met

---

# Tradeoffs

# What Was Skipped

* No database (used in-memory storage)
* No advanced authentication
* Basic UI only

---

# Why

* Focus was on speed and core functionality
* Assignment priority was AI usage and working system

---

# Future Improvements

* Add MongoDB for persistent storage
* Implement authentication (JWT)
* Build advanced frontend (React)
* Deploy on cloud (Render / AWS)
* Improve UI design

---

# Conclusion

This project demonstrates how AI tools can be used effectively to build a working system quickly.
The focus was on delivering all core features with clean and simple implementation.
