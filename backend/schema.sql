-- =======================================================
-- Pranjal Chirmade - Portfolio Database Schema
-- Database: portfolio_db
-- =======================================================

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- 1. Contact Inquiries Table
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    tagline VARCHAR(255),
    description TEXT,
    github_url VARCHAR(255),
    tech_stack VARCHAR(255)
);

-- Seed initial projects if table is empty
INSERT IGNORE INTO projects (id, title, category, tagline, description, github_url, tech_stack)
VALUES 
('sevahealth', 'SevaHealth AI', 'aiml', 'Preventive Healthcare & NCD Early-Warning Platform', 'AI-assisted preventive healthcare platform for early identification of NCD risks.', 'https://github.com/pranjalchirmade09326-hash/SevaHealthAI', 'Python, AI/ML, REST APIs, Health Analytics'),
('jobconnect', 'JobConnect Portal', 'fullstack', 'Role-Based Hiring & Career Platform', 'Full-stack recruitment portal with 3-tier Role-Based Access Control (Admin, Employer, Job Seeker).', 'https://github.com/pranjalchirmade09326-hash/Jobconnect', 'React.js, Node.js, Express.js, MySQL, JWT'),
('carcare', 'CarCare Station Manager', 'systems', 'Automated Vehicle Booking & Tracking', 'Automotive service management system with bay tracking and payment integration.', 'https://github.com/pranjalchirmade09326-hash/Carservicestation', 'React.js, Node.js, Express.js, MySQL, Payments'),
('shopease', 'Shopease E-Commerce', 'fullstack', 'Decoupled Online Retail Store', 'Decoupled React-Express e-commerce platform with ACID transactional inventory handling.', 'https://github.com/pranjalchirmade09326-hash/Shopease', 'React.js, Node.js, Express.js, MySQL, Bcrypt, JWT');
