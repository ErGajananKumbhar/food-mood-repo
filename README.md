FoodMood – Online Food Ordering Application

FoodMood is a full-stack food ordering and management application built with Spring Boot, Microservices, and React.
It allows customers to browse restaurants, view menus, place orders, and track deliveries in real time.

🔑 Features

User Module: Register, login, profile management, browse restaurants & menus.

Admin Module: Add/update restaurants, manage menus, view orders.

Order Management: Place orders, order tracking, and simulated payment.

Microservices Architecture:

User Service – manages customers & authentication (JWT, Spring Security).

Restaurant Service – handles restaurants & menus.

Order Service – processes orders and order tracking.

Notification Service – sends updates (simulated with JMS/RabbitMQ).

Database Integration: MySQL/PostgreSQL using JPA/Hibernate.

Frontend (React): Responsive UI with restaurant listing, cart, and checkout flow.

API Testing: Postman collections for all APIs.

Deployment Ready: Dockerized microservices with environment-based configuration.

🛠️ Tech Stack

Frontend: React.js, HTML5, CSS3, Bootstrap/Tailwind

Backend: Java, Spring Boot, Spring Security, Spring Cloud, Microservices

Database: MySQL / PostgreSQL

Messaging: JMS / RabbitMQ (for notifications & async processing)

Tools & Deployment: Git, Maven, Docker, Postman

📌 Repository Purpose
This project was created for learning and demonstration of full-stack development and microservices architecture. It showcases how modern applications are designed and built using Spring Boot + React
