# KCG Grievance Redressal System (KCG GRS)

> Enterprise Grievance Management Platform for KCG College of Technology

---

# Overview

The **KCG Grievance Redressal System (KCG GRS)** is a centralized grievance management platform developed for **KCG College of Technology, Chennai**.

The system digitizes the complete grievance handling process within the institution by replacing traditional paper-based and email-based complaint handling with a structured workflow-driven platform.

The application provides controlled access to different institutional authorities, ensuring that every grievance follows an approved review process while maintaining accountability, transparency, security, and complete auditability.

The platform consists of:

- React Web Portal
- Express.js REST API
- PostgreSQL Database
- Socket.IO Real-time Communication
- MinIO Object Storage
- Dockerized Deployment
- Nginx Reverse Proxy
- Flutter Mobile Application (SpeakUp KCG)

---

# Objectives

The primary objectives of KCG GRS are:

- Centralized grievance management
- Transparent grievance tracking
- Digital workflow automation
- Role-based grievance processing
- SLA monitoring
- Appeal management
- Secure document management
- Complete audit trail
- Institutional compliance

---

# Key Features

## Student Portal

Students can

- Submit grievances
- Attach supporting documents
- Upload images
- Upload PDF documents
- Upload videos
- Track grievance status
- View official remarks
- Receive notifications
- View circulars
- Submit additional responses when requested

---

## Committee Operator

Responsible for

- Initial grievance screening
- Validation
- Assigning grievances to appropriate domains
- Returning incomplete submissions
- Monitoring assignment status

---

## Domain Officer

Responsible for

- Investigating grievances
- Recording observations
- Uploading action reports
- Communicating with committee authority

---

## Committee Authority

Responsible for

- Reviewing action reports
- Returning reports for correction
- Approving resolutions
- Rejecting resolutions
- Escalating unresolved grievances
- SLA monitoring
- Appeal handling

---

## Principal

Responsible for

- Reviewing escalated grievances
- Final institutional decision
- Oversight of critical cases

---

## Ombudsman

Responsible for

- Independent appeal review
- Reviewing institutional decisions
- Providing final recommendations

---

## System Administrator

Responsible for

- User management
- Role management
- System configuration
- Master data
- Circular management
- Permission management
- Infrastructure maintenance

---

# Workflow

```text

Student
    │
    ▼
Submit Grievance
    │
    ▼
Committee Operator
(Screening & Assignment)
    │
    ▼
Domain Officer
(Investigation)
    │
    ▼
Action Report
    │
    ▼
Committee Authority
    │
 ┌──┴─────────────┐
 │                │
 ▼                ▼
Approve        Return
 │                │
 ▼                │
Resolved ◄────────┘
 │
 ▼
Appeal (Optional)
 │
 ▼
Ombudsman
 │
 ▼
Principal (If Required)

```

---

# Grievance Lifecycle

```text
Submitted

↓

Assigned

↓

In Investigation

↓

Action Submitted

↓

Committee Review

↓

Resolved

↓

Closed
```

Alternative states

- Returned to Operator
- Returned to Domain
- Rejected
- Escalated
- Appealed

---

# Role Based Access Control (RBAC)

The platform follows strict Role-Based Access Control.

Each authenticated user receives permissions according to assigned institutional roles.

Examples:

| Role | Access |
|-------|----------|
| Student | Own grievances only |
| Operator | Assigned workflow |
| Domain | Assigned grievances |
| Committee Authority | Review workflow |
| Principal | Escalated cases |
| Ombudsman | Appeals |
| Administrator | Configuration only |

Administrators do **not** have unrestricted access to grievance contents unless explicitly authorized by application permissions.

---

# System Architecture

```text

                    Internet
                        │
                        │
                 HTTPS (443)
                        │
                ┌──────────────┐
                │    NGINX     │
                └──────┬───────┘
                       │
         ┌─────────────┴─────────────┐
         │                           │
         ▼                           ▼
 React Frontend                Express Backend
   (Vite)                       REST API
                                    │
                    ┌───────────────┼──────────────┐
                    │               │              │
                    ▼               ▼              ▼
             PostgreSQL         MinIO         Socket.IO
             Database        Object Storage    Server

```

---

# High-Level Architecture

```text

                 +-----------------------+
                 |    React Frontend     |
                 +-----------+-----------+
                             |
                      REST API / WebSocket
                             |
                 +-----------+-----------+
                 |     Express Server    |
                 +-----------+-----------+
                             |
          +------------------+------------------+
          |                  |                  |
          ▼                  ▼                  ▼
 PostgreSQL Database      MinIO Storage     Notification Engine

```

---

# Technology Stack

## Frontend

- React
- Vite
- JavaScript
- HTML5
- CSS3
- Socket.IO Client

---

## Backend

- Node.js
- Express.js
- Socket.IO
- JWT Authentication
- Multer
- REST APIs

---

## Database

- PostgreSQL

Contains approximately 50+ relational tables including

- Users
- Roles
- Grievances
- Attachments
- Notifications
- Audit Logs
- Circulars
- SLA Configuration
- Appeals

---

## Storage

MinIO Object Storage

Stores

- Images
- Videos
- PDF documents
- Supporting evidence

---

## Reverse Proxy

NGINX

Responsible for

- HTTPS
- Reverse proxy
- Static frontend
- API routing
- Socket.IO proxy

---

## Mobile Application

Flutter

Application Name:

**SpeakUp KCG**

Features

- Submit grievances
- Track grievances
- Upload documents
- Push notifications
- Circulars

---

# Deployment Architecture

```text

Ubuntu Server

│

├── Docker

│ ├── React Frontend

│ ├── Express Backend

│ └── NGINX

│

├── PostgreSQL

├── MinIO

└── SSL Certificate

```

---

# Docker Containers

Current deployment uses

- Frontend Container
- Backend Container
- NGINX Container

Infrastructure services

- PostgreSQL
- MinIO

run directly on the server.

---

# Repository Structure

```
kcg-grs-production
│
├── docker-compose.yml
├── nginx/
├── scripts/
├── .env.example
│
├── KCG_Grievance/
│ └── Backend Source
│
├── kcg-grs-frontend/
│ └── React Frontend
│
└── README.md
```

---

# Environment Variables

Example

```
APP_BASE_URL=

DATABASE_URL=

JWT_SECRET=

MINIO_ENDPOINT=

MINIO_ACCESS_KEY=

MINIO_SECRET_KEY=

SOCKET_PORT=

```

---

# File Upload Support

Supported uploads include

- Images
- PDF Documents
- Videos

Uploaded files are stored inside MinIO Object Storage.

The application stores only metadata inside PostgreSQL.

---

# Authentication

The platform uses

- Secure Login
- JWT Authentication
- Protected REST APIs
- Role Validation
- Permission Middleware

---

# Notifications

Supports

- In-app notifications
- Mobile push notifications
- Workflow alerts
- Status updates

---

# Audit Trail

Every important workflow action is recorded.

Examples

- Assignment
- Status changes
- Approval
- Rejection
- Escalation
- Appeal
- User activity

---

# Security

The application implements

- Role Based Access Control
- JWT Authentication
- Protected APIs
- HTTPS
- Secure file storage
- Audit logging
- Controlled access permissions

---

# Database Overview

Major modules include

- User Management
- Role Management
- Grievance Management
- Attachments
- Notifications
- Circulars
- Appeals
- SLA Monitoring
- Audit Logs

---

# API Modules

Major REST modules include

- Authentication
- Users
- Roles
- Grievances
- Attachments
- Circulars
- Notifications
- Appeals
- Dashboard
- Administration

---

# Real-Time Communication

Socket.IO is used for

- Live notification delivery
- Status updates
- Real-time workflow synchronization

---

# SLA Monitoring

The system continuously monitors grievance timelines.

Supports

- Due date calculation
- SLA breach detection
- Escalation workflow
- Monitoring dashboard

---

# Supported Roles

- Student
- Committee Operator
- Domain Officer
- Committee Authority
- Principal
- Ombudsman
- System Administrator

---

# Production Environment

Current deployment

- Ubuntu Server
- Docker Compose
- NGINX
- PostgreSQL
- MinIO
- SSL Enabled
- Reverse Proxy
- HTTPS

---

# Future Enhancements

Potential future improvements may include

- Email notifications
- Advanced reporting
- Institutional analytics dashboards
- Multi-campus support
- Additional integrations
- Performance optimizations

---

# Project Information

**Project Name**

KCG Grievance Redressal System

**Short Name**

KCG GRS

**Organization**

KCG College of Technology

Chennai, Tamil Nadu, India

---

# License

Internal Institutional Software

This repository contains proprietary software developed for KCG College of Technology.

Unauthorized distribution or commercial use is prohibited.

---

# Maintainer

Developed and maintained for

**KCG College of Technology**

Chennai, Tamil Nadu, India
