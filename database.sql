-- FreelanceHub Database Schema
-- Run this in phpMyAdmin to set up the database

CREATE DATABASE IF NOT EXISTS freelancehub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE freelancehub;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('client', 'freelancer') DEFAULT 'freelancer',
    country VARCHAR(100),
    location VARCHAR(100),
    bio TEXT,
    avatar VARCHAR(255),
    hourly_rate DECIMAL(10,2),
    rating DECIMAL(2,1) DEFAULT 5.0,
    reviews_count INT DEFAULT 0,
    completed_jobs INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Jobs table
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    budget_type ENUM('Fixed Price', 'Hourly', 'Monthly') DEFAULT 'Fixed Price',
    budget_range VARCHAR(100),
    description TEXT NOT NULL,
    country VARCHAR(100),
    location VARCHAR(100) DEFAULT 'Remote',
    status ENUM('open', 'in_progress', 'completed', 'closed') DEFAULT 'open',
    proposals_count INT DEFAULT 0,
    posted_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Skills table
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- User skills (many-to-many)
CREATE TABLE user_skills (
    user_id INT,
    skill_id INT,
    PRIMARY KEY (user_id, skill_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- Job skills (many-to-many)
CREATE TABLE job_skills (
    job_id INT,
    skill_id INT,
    PRIMARY KEY (job_id, skill_id),
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- Proposals table
CREATE TABLE proposals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    freelancer_id INT NOT NULL,
    cover_letter TEXT,
    proposed_budget DECIMAL(10,2),
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (freelancer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample skills
INSERT INTO skills (name) VALUES
('React'), ('Node.js'), ('Python'), ('AWS'), ('MongoDB'),
('Figma'), ('Adobe XD'), ('UI Design'), ('Prototyping'), ('User Research'),
('Flutter'), ('Dart'), ('Firebase'), ('REST APIs'), ('Mobile Payment'),
('WordPress'), ('SEO'), ('Responsive Design'), ('JavaScript'), ('Content Management'),
('Adobe Illustrator'), ('Packaging Design'), ('Logo Design'), ('Branding'), ('Print Design'),
('Content Writing'), ('Amharic'), ('Translation'), ('Copywriting'), ('Technical Writing'),
('Digital Marketing'), ('Social Media'), ('Google Ads'), ('Analytics'),
('Machine Learning'), ('Pandas'), ('Scikit-learn'), ('SQL'), ('Data Visualization'),
('Photoshop'), ('Illustrator'), ('iOS'), ('Android'), ('Swift'), ('Kotlin'),
('Docker'), ('Kubernetes'), ('CI/CD'), ('Terraform'), ('PostgreSQL'),
('TensorFlow'), ('PyTorch'), ('Express'), ('Stripe API');

-- Insert sample Ethiopian freelancer
INSERT INTO users (first_name, last_name, email, password, role, country, location, bio, hourly_rate, rating, reviews_count, completed_jobs, avatar) VALUES
('Asinakech', 'Kebede', 'dawit@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Ethiopian developer specializing in fintech and e-commerce solutions for the African market.', 35.00, 4.8, 34, 48, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'),
('Kefta', 'Alemu', 'hiwot@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Passionate designer creating modern interfaces with Ethiopian cultural influences.', 30.00, 4.9, 27, 39, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'),
('Abush', 'Tadesse', 'yonas@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Mobile developer building apps for local Ethiopian businesses and startups.', 28.00, 4.7, 19, 28, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200'),
('Yeshewonde', 'Bekele', 'selamawit@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Bilingual writer and translator specializing in English-Amharic content for international clients.', 25.00, 4.8, 42, 65, 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200'),
('Desalegn', 'Girma', 'desalegn@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Full stack developer with expertise in web and mobile applications for Ethiopian businesses.', 32.00, 4.9, 38, 56, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200'),
('Tegen', 'Mekonnen', 'tegen@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Digital marketing specialist helping Ethiopian businesses grow their online presence and reach global markets.', 26.00, 4.7, 31, 44, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200'),
('Tesfalegn', 'Haile', 'tesfalegn@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Backend developer specializing in scalable API development and database architecture for Ethiopian startups.', 33.00, 4.8, 28, 41, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200');

-- Insert sample client
INSERT INTO users (first_name, last_name, email, password, role, country, location, bio, rating, reviews_count, completed_jobs) VALUES
('Asinakech', 'Gibore', 'Asinakech@addistech.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'client', 'Ethiopia', 'Addis Ababa, Ethiopia', 'Founder of Addis Tech Solutions', 4.9, 15, 5);

-- Insert international freelancers
INSERT INTO users (first_name, last_name, email, password, role, country, location, bio, hourly_rate, rating, reviews_count, completed_jobs, avatar) VALUES
('Rajesh', 'Kumar', 'rajesh@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'India', 'Bangalore, India', 'Experienced developer from India Silicon Valley, delivering quality web solutions for global clients.', 25.00, 4.9, 156, 198, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'),
('Chioma', 'Okafor', 'chioma@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Nigeria', 'Lagos, Nigeria', 'Nigerian developer building innovative mobile solutions for African and international markets.', 30.00, 4.7, 89, 76, 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200'),
('Anna', 'Petrova', 'anna@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Ukraine', 'Kyiv, Ukraine', 'Award-winning Ukrainian designer creating intuitive digital experiences for European clients.', 35.00, 5.0, 67, 94, 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200'),
('Carlos', 'Mendez', 'carlos@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Argentina', 'Buenos Aires, Argentina', 'WordPress expert helping businesses establish their online presence with custom solutions.', 28.00, 4.8, 112, 145, 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200'),
('Priya', 'Sharma', 'priya@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'India', 'Mumbai, India', 'Marketing expert driving growth for startups across Asia and beyond.', 22.00, 4.9, 78, 103, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'),
('Ahmed', 'Hassan', 'ahmed@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Egypt', 'Cairo, Egypt', 'Egyptian developer specializing in scalable backend systems and API development.', 32.00, 4.7, 45, 58, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200'),
('Maria', 'Santos', 'maria@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'Philippines', 'Manila, Philippines', 'Creative Filipino designer bringing brands to life with stunning visuals and illustrations.', 27.00, 4.9, 134, 187, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'),
('Omar', 'Abdullah', 'omar@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'freelancer', 'UAE', 'Dubai, UAE', 'UAE-based data expert helping businesses make informed decisions through analytics.', 38.00, 4.8, 56, 72, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200');

-- Insert sample Ethiopian jobs
INSERT INTO jobs (client_id, title, category, budget_type, budget_range, description, country, location, proposals_count) VALUES
(5, 'Mobile App Developer for Ethiopian Fintech Startup', 'Mobile Development', 'Fixed Price', '$2,000 - $4,000', 'Addis Ababa-based fintech startup seeking a mobile developer to build a payment wallet app. Experience with Amharic language support and local payment integrations preferred.', 'Ethiopia', 'Addis Ababa, Ethiopia', 7),
(5, 'Website Development for Ethiopian Tourism Company', 'Web Development', 'Fixed Price', '$1,500 - $3,000', 'Create a beautiful tourism website showcasing Ethiopia\'s rich culture, historic sites like Lalibela and Axum, and safari experiences. Must be mobile-responsive and SEO-optimized.', 'Ethiopia', 'Addis Ababa, Ethiopia', 11),
(5, 'Graphic Designer for Ethiopian Coffee Brand', 'Design & Creative', 'Fixed Price', '$800 - $1,500', 'Design packaging, logo, and marketing materials for an Ethiopian coffee exporting company. Understanding of Ethiopian coffee culture and heritage is a plus.', 'Ethiopia', 'Addis Ababa, Ethiopia', 18);

-- Insert international jobs
INSERT INTO jobs (client_id, title, category, budget_type, budget_range, description, country, location, proposals_count) VALUES
(6, 'E-commerce Platform for Indian Retail Chain', 'Web Development', 'Fixed Price', '$5,000 - $10,000', 'Looking for a full-stack developer to build a scalable e-commerce platform for a retail chain with 50+ stores across India. Must support multiple languages and payment gateways.', 'India', 'Bangalore, India', 24),
(7, 'Mobile Banking App for Nigerian Bank', 'Mobile Development', 'Fixed Price', '$8,000 - $15,000', 'Major Nigerian bank seeking experienced mobile developers to create a secure banking app with support for local payment methods and USSD integration.', 'Nigeria', 'Lagos, Nigeria', 31),
(8, 'SaaS Dashboard UI Design', 'Design & Creative', 'Fixed Price', '$3,000 - $6,000', 'European tech startup needs a talented UI/UX designer to create a modern dashboard for our B2B SaaS product. Experience with design systems preferred.', 'Ukraine', 'Kyiv, Ukraine', 19),
(9, 'WordPress Migration and Redesign', 'Web Development', 'Fixed Price', '$1,500 - $2,500', 'Need to migrate an existing WordPress site to a new host and redesign with modern theme. Site has 500+ products in WooCommerce.', 'Argentina', 'Buenos Aires, Argentina', 15),
(10, 'Digital Marketing Campaign for Middle East Launch', 'Marketing', 'Fixed Price', '$2,000 - $4,000', 'Looking for a marketing specialist to help launch our product in UAE, Saudi Arabia and Egypt markets. Must understand regional marketing channels.', 'UAE', 'Dubai, UAE', 12);

-- Link skills to Ethiopian freelancers
INSERT INTO user_skills (user_id, skill_id) VALUES
-- Dawit skills
(1, 1), (1, 2), (1, 11), (1, 3), (1, 46),
-- Hiwot skills
(2, 6), (2, 7), (2, 24), (2, 8), (2, 9),
-- Yonas skills
(3, 11), (3, 41), (3, 42), (3, 12), (3, 13),
-- Selamawit skills
(4, 26), (4, 27), (4, 28), (4, 17), (4, 30);

-- Link skills to jobs
INSERT INTO job_skills (job_id, skill_id) VALUES
-- Fintech job skills
(1, 11), (1, 12), (1, 13), (1, 14), (1, 15),
-- Tourism website skills
(2, 17), (2, 18), (2, 19), (2, 20), (2, 16),
-- Coffee brand skills
(3, 21), (3, 22), (3, 23), (3, 24), (3, 25);

-- Milestones table for tracking project payments
CREATE TABLE milestones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE,
    status ENUM('pending', 'in_progress', 'completed', 'paid') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Payments table
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    milestone_id INT,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('credit_card', 'bank_transfer', 'paypal', 'crypto') DEFAULT 'credit_card',
    status ENUM('pending', 'processing', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    description TEXT,
    milestone_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (milestone_id) REFERENCES milestones(id) ON DELETE SET NULL,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Payment methods table for saved cards
CREATE TABLE payment_methods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('credit_card', 'bank_account', 'paypal') NOT NULL,
    last_four VARCHAR(4),
    brand VARCHAR(50),
    expiry_month INT,
    expiry_year INT,
    is_default BOOLEAN DEFAULT FALSE,
    stripe_payment_method_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Escrow/wallet table for holding funds
CREATE TABLE wallets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    balance DECIMAL(10,2) DEFAULT 0.00,
    held_balance DECIMAL(10,2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Transactions table for wallet history
CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    wallet_id INT NOT NULL,
    type ENUM('deposit', 'withdrawal', 'payment_sent', 'payment_received', 'escrow_hold', 'escrow_release', 'fee') NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT,
    related_job_id INT,
    related_payment_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wallet_id) REFERENCES wallets(id) ON DELETE CASCADE,
    FOREIGN KEY (related_job_id) REFERENCES jobs(id) ON DELETE SET NULL,
    FOREIGN KEY (related_payment_id) REFERENCES payments(id) ON DELETE SET NULL
);

-- Insert sample milestones for Ethiopian jobs
INSERT INTO milestones (job_id, name, description, amount, status) VALUES
(1, 'Project Setup & UI Design', 'Initial setup and wireframe designs', 500.00, 'completed'),
(1, 'Core Development', 'Backend and frontend development', 1500.00, 'in_progress'),
(1, 'Testing & Deployment', 'QA testing and production deployment', 500.00, 'pending');

-- Insert sample payments
INSERT INTO payments (job_id, sender_id, receiver_id, amount, payment_method, status, milestone_name, description) VALUES
(1, 5, 1, 500.00, 'credit_card', 'completed', 'Project Setup & UI Design', 'Initial milestone payment for fintech app'),
(2, 5, 2, 750.00, 'bank_transfer', 'pending', 'Homepage Design', 'Deposit for tourism website homepage design');

-- Create wallets for Ethiopian freelancers
INSERT INTO wallets (user_id, balance, currency) VALUES
(1, 450.00, 'USD'),  -- Dawit (after platform fee)
(2, 0.00, 'USD'),    -- Hiwot
(3, 0.00, 'USD'),    -- Yonas
(4, 320.00, 'USD'),  -- Selamawit
(5, 1250.00, 'USD'); -- Abebe (client wallet)
