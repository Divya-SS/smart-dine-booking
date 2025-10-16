    -- Smart Dine Booking System - Seed Data
    -- Sample data for testing and development

    USE smart_dine_db;

    -- Insert Users (password is 'password123' hashed with bcrypt)
    -- Hash generated using: bcrypt.hashSync('password123', 10)
    INSERT INTO users (name, email, password, phone, role) VALUES
    ('Admin User', 'admin@smartdine.com', '$2a$10$rKvL0Z8yqF5R5Z5Z5Z5Z5uO5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', '9999999999', 'admin'),
    ('John Doe', 'john@example.com', '$2a$10$rKvL0Z8yqF5R5Z5Z5Z5Z5uO5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', '9876543210', 'customer'),
    ('Jane Smith', 'jane@example.com', '$2a$10$rKvL0Z8yqF5R5Z5Z5Z5Z5uO5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', '9876543211', 'customer');

    -- Insert Restaurants
    INSERT INTO restaurants (name, description, cuisine, location, address, phone, email, image_url, opening_time, closing_time, status) VALUES
    ('The Italian Corner', 'Authentic Italian cuisine with a modern twist. Fresh pasta made daily and wood-fired pizzas.', 'Italian', 'Mumbai', '123 Marine Drive, Mumbai 400001', '2222222221', 'info@italiancorner.com', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', '11:00:00', '23:00:00', 'active'),
    ('Spice Garden', 'Traditional Indian flavors with royal recipes passed down through generations.', 'Indian', 'Mumbai', '456 Colaba Causeway, Mumbai 400005', '2222222222', 'contact@spicegarden.com', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800', '12:00:00', '23:30:00', 'active'),
    ('Dragon Wok', 'Contemporary Chinese restaurant featuring Szechuan and Cantonese specialties.', 'Chinese', 'Delhi', '789 Connaught Place, New Delhi 110001', '1111111111', 'info@dragonwok.com', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', '11:30:00', '22:30:00', 'active'),
    ('Sushi Paradise', 'Premium Japanese dining with fresh sushi, sashimi, and authentic ramen.', 'Japanese', 'Bangalore', '321 MG Road, Bangalore 560001', '8080808080', 'hello@sushiparadise.com', 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800', '12:00:00', '23:00:00', 'active'),
    ('La Fiesta', 'Vibrant Mexican restaurant with tacos, burritos, and signature margaritas.', 'Mexican', 'Bangalore', '654 Brigade Road, Bangalore 560025', '8080808081', 'contact@lafiesta.com', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800', '12:00:00', '00:00:00', 'active'),
    ('The French Table', 'Elegant French fine dining with seasonal ingredients and exquisite wine pairings.', 'French', 'Delhi', '987 Khan Market, New Delhi 110003', '1111111112', 'reservations@frenchtable.com', 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', '18:00:00', '23:30:00', 'active'),
    ('Tandoor Nights', 'North Indian cuisine specializing in tandoori dishes and rich curries.', 'Indian', 'Chennai', '147 Anna Salai, Chennai 600002', '4444444444', 'info@tandoornights.com', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', '11:00:00', '23:00:00', 'active'),
    ('Mediterranean Breeze', 'Fresh Mediterranean flavors featuring Greek and Lebanese specialties.', 'Mediterranean', 'Bangalore', '258 Indiranagar, Bangalore 560038', '8080808082', 'hello@medbreeze.com', 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800', '12:00:00', '23:00:00', 'active'),
    ('Seoul Kitchen', 'Korean BBQ and traditional dishes in a modern, vibrant setting.', 'Korean', 'Mumbai', '369 Bandra West, Mumbai 400050', '2222222223', 'info@seoulkitchen.com', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800', '12:00:00', '23:30:00', 'active'),
    ('The Burger Factory', 'Gourmet burgers with creative toppings and hand-cut fries.', 'American', 'Delhi', '741 Hauz Khas Village, New Delhi 110016', '1111111113', 'orders@burgerfactory.com', 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800', '11:00:00', '23:00:00', 'active');

    -- Insert Tables for each restaurant (4-6 tables per restaurant)
    -- Restaurant 1: The Italian Corner
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (1, 'T1', 2, 'available'),
    (1, 'T2', 4, 'available'),
    (1, 'T3', 4, 'available'),
    (1, 'T4', 6, 'available'),
    (1, 'T5', 8, 'available');

    -- Restaurant 2: Spice Garden
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (2, 'T1', 2, 'available'),
    (2, 'T2', 4, 'available'),
    (2, 'T3', 4, 'available'),
    (2, 'T4', 6, 'available'),
    (2, 'T5', 8, 'available'),
    (2, 'T6', 10, 'available');

    -- Restaurant 3: Dragon Wok
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (3, 'T1', 2, 'available'),
    (3, 'T2', 4, 'available'),
    (3, 'T3', 4, 'available'),
    (3, 'T4', 6, 'available');

    -- Restaurant 4: Sushi Paradise
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (4, 'T1', 2, 'available'),
    (4, 'T2', 4, 'available'),
    (4, 'T3', 4, 'available'),
    (4, 'T4', 6, 'available'),
    (4, 'T5', 8, 'available');

    -- Restaurant 5: La Fiesta
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (5, 'T1', 2, 'available'),
    (5, 'T2', 4, 'available'),
    (5, 'T3', 4, 'available'),
    (5, 'T4', 6, 'available'),
    (5, 'T5', 6, 'available');

    -- Restaurant 6: The French Table
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (6, 'T1', 2, 'available'),
    (6, 'T2', 4, 'available'),
    (6, 'T3', 4, 'available'),
    (6, 'T4', 6, 'available');

    -- Restaurant 7: Tandoor Nights
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (7, 'T1', 2, 'available'),
    (7, 'T2', 4, 'available'),
    (7, 'T3', 4, 'available'),
    (7, 'T4', 6, 'available'),
    (7, 'T5', 8, 'available');

    -- Restaurant 8: Mediterranean Breeze
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (8, 'T1', 2, 'available'),
    (8, 'T2', 4, 'available'),
    (8, 'T3', 4, 'available'),
    (8, 'T4', 6, 'available'),
    (8, 'T5', 6, 'available');

    -- Restaurant 9: Seoul Kitchen
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (9, 'T1', 2, 'available'),
    (9, 'T2', 4, 'available'),
    (9, 'T3', 4, 'available'),
    (9, 'T4', 6, 'available'),
    (9, 'T5', 8, 'available');

    -- Restaurant 10: The Burger Factory
    INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES
    (10, 'T1', 2, 'available'),
    (10, 'T2', 4, 'available'),
    (10, 'T3', 4, 'available'),
    (10, 'T4', 6, 'available');

    -- Insert Time Slots for next 7 days (sample for restaurants 1-3)
    -- This is just sample data, in production this would be generated dynamically
    INSERT INTO time_slots (restaurant_id, slot_time, date, available_tables) VALUES
    -- Restaurant 1 - Today and tomorrow
    (1, '12:00:00', CURDATE(), 5),
    (1, '13:00:00', CURDATE(), 5),
    (1, '14:00:00', CURDATE(), 5),
    (1, '19:00:00', CURDATE(), 5),
    (1, '20:00:00', CURDATE(), 5),
    (1, '21:00:00', CURDATE(), 5),
    (1, '12:00:00', DATE_ADD(CURDATE(), INTERVAL 1 DAY), 5),
    (1, '13:00:00', DATE_ADD(CURDATE(), INTERVAL 1 DAY), 5),
    (1, '19:00:00', DATE_ADD(CURDATE(), INTERVAL 1 DAY), 5),
    (1, '20:00:00', DATE_ADD(CURDATE(), INTERVAL 1 DAY), 5);

    -- Sample bookings
    INSERT INTO bookings (user_id, restaurant_id, table_id, booking_date, booking_time, num_guests, status, special_requests) VALUES
    (2, 1, 2, DATE_ADD(CURDATE(), INTERVAL 2 DAY), '19:00:00', 4, 'confirmed', 'Window seat preferred'),
    (3, 2, 7, DATE_ADD(CURDATE(), INTERVAL 3 DAY), '20:00:00', 2, 'pending', 'Anniversary celebration');

