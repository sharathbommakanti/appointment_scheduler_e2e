# Appointment Scheduler - Microservices Architecture

A comprehensive appointment scheduling system built with Angular frontend and Spring Boot microservices, featuring Kafka for event-driven communication.

## Architecture Overview

```
┌─────────────────┐
│  Angular App    │
│  (Port 4200)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   API Gateway    │
│   (Port 8080)    │
└────────┬────────┘
         │
    ┌────┴────┬──────────────┬──────────────┐
    ▼         ▼              ▼              ▼
┌────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ Eureka │ │   User   │ │Appointment│ │Notification│
│ Server │ │ Service  │ │  Service  │ │  Service  │
│ :8761  │ │  :8081   │ │  :8082    │ │  :8083    │
└────────┘ └──────────┘ └──────────┘ └──────────┘
                              │              │
                              └──────┬───────┘
                                     ▼
                              ┌──────────┐
                              │   Kafka   │
                              │  :9092    │
                              └──────────┘
```

## Services

### 1. Eureka Server (Service Discovery)
- **Port:** 8761
- **Purpose:** Service registry and discovery
- **URL:** http://localhost:8761

### 2. API Gateway
- **Port:** 8080
- **Purpose:** Single entry point for all client requests
- **Routes:**
  - `/api/users/**` → User Service
  - `/api/appointments/**` → Appointment Service
  - `/api/notifications/**` → Notification Service

### 3. User Service
- **Port:** 8081
- **Purpose:** User management and authentication
- **Features:**
  - User registration/login
  - JWT token generation
  - Role-based access (ADMIN, DOCTOR, PATIENT, RECEPTIONIST)
  - User CRUD operations

### 4. Appointment Service
- **Port:** 8082
- **Purpose:** Appointment management
- **Features:**
  - Create/Update/Cancel appointments
  - Conflict detection
  - Status management
  - Kafka event publishing

### 5. Notification Service
- **Port:** 8083
- **Purpose:** Notification management
- **Features:**
  - Kafka event consumption
  - In-app notifications
  - Notification history
  - Read/unread status

### 6. Angular Frontend
- **Port:** 4200
- **Purpose:** User interface
- **Features:**
  - Role-based routing
  - Authentication
  - Appointment management
  - Dashboard for each role

## Prerequisites

- Java 17+
- Maven 3.6+
- Node.js 18+
- Angular CLI 17+
- Kafka (or Docker for Kafka)
- H2 Database (included, or PostgreSQL/MySQL)

## Getting Started

### 1. Start Kafka

```bash
# Using Docker
docker run -p 9092:9092 apache/kafka:latest

# Or download and start Kafka locally
# https://kafka.apache.org/downloads
```

### 2. Start Microservices

Start services in this order:

```bash
# 1. Eureka Server
cd eureka-server
mvn spring-boot:run

# 2. User Service
cd user-service
mvn spring-boot:run

# 3. Appointment Service
cd appointment-service
mvn spring-boot:run

# 4. Notification Service
cd notification-service
mvn spring-boot:run

# 5. API Gateway
cd api-gateway
mvn spring-boot:run
```

### 3. Start Angular Frontend

```bash
cd angular-frontend
npm install
ng serve
```

Access the application at: http://localhost:4200

## User Roles

### Patient
- View own appointments
- Create appointments
- Cancel appointments
- Receive notifications

### Doctor
- View schedule
- View patient appointments
- Update appointment status
- Receive notifications

### Receptionist
- Manage appointments
- View all appointments
- Update appointment details

### Admin
- Full system access
- User management
- System configuration

## API Endpoints

### Authentication
- `POST /api/users/auth/register` - Register new user
- `POST /api/users/auth/login` - Login

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/{id}` - Get appointment by ID
- `GET /api/appointments/patient/{patientId}` - Get patient appointments
- `GET /api/appointments/doctor/{doctorId}` - Get doctor appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/{id}` - Update appointment
- `PUT /api/appointments/{id}/cancel` - Cancel appointment
- `DELETE /api/appointments/{id}` - Delete appointment

### Notifications
- `GET /api/notifications/user/{userId}` - Get user notifications
- `GET /api/notifications/user/{userId}/unread` - Get unread notifications
- `GET /api/notifications/user/{userId}/unread-count` - Get unread count
- `PUT /api/notifications/{id}/read` - Mark as read

## Kafka Topics

- `appointment-created` - Published when appointment is created
- `appointment-status-changed` - Published when status changes
- `appointment-cancelled` - Published when appointment is cancelled

## Features

✅ Microservices Architecture
✅ Service Discovery (Eureka)
✅ API Gateway (Spring Cloud Gateway)
✅ JWT Authentication
✅ Role-Based Access Control
✅ Kafka Event-Driven Communication
✅ Angular Frontend with Multiple Modules
✅ Real-time Notifications
✅ Appointment Conflict Detection
✅ RESTful APIs

## Development

### Building Services

```bash
# Build all services
mvn clean install

# Build specific service
cd <service-name>
mvn clean package
```

### Running Tests

```bash
mvn test
```

## Configuration

### Database

By default, all services use H2 in-memory database. To use PostgreSQL:

1. Add PostgreSQL dependency to `pom.xml`
2. Update `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/appointments
    username: your_username
    password: your_password
```

### Kafka

Update Kafka bootstrap servers in `application.yml`:

```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
```

## License

MIT

