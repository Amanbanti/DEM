-- Insert demo admin user
INSERT INTO users (id, name, phone, role, wallet, membershipId) VALUES
('admin-demo', 'Demo Admin', '+251911000000', 'admin', 100000, 'p9');

-- Insert some demo users with different membership levels
INSERT INTO users (id, name, phone, wallet, membershipId) VALUES
('user-demo-1', 'Alice Johnson', '+251911****01', 15000, 'p2'),
('user-demo-2', 'Bob Smith', '+251911****02', 50000, 'p3'),
('user-demo-3', 'Carol Davis', '+251911****03', 2000, 'p1'),
('user-demo-4', 'David Wilson', '+251911****04', 0, 'intern'),
('user-demo-5', 'Eva Brown', '+251911****05', 200000, 'p5');

-- Insert some demo transactions
INSERT INTO transactions (id, userId, type, amount, status, description, createdAt) VALUES
('tx-1', 'user-demo-1', 'RECHARGE', 7200, 'SUCCESS', 'Upgraded to P2', datetime('now', '-2 days')),
('tx-2', 'user-demo-1', 'EARNING', 240, 'SUCCESS', 'Daily income P2', datetime('now', '-1 day')),
('tx-3', 'user-demo-2', 'RECHARGE', 24000, 'SUCCESS', 'Upgraded to P3', datetime('now', '-5 days')),
('tx-4', 'user-demo-2', 'EARNING', 800, 'SUCCESS', 'Daily income P3', datetime('now', '-1 day')),
('tx-5', 'user-demo-3', 'RECHARGE', 2400, 'SUCCESS', 'Upgraded to P1', datetime('now', '-1 day')),
('tx-6', 'user-demo-4', 'EARNING', 80, 'SUCCESS', 'Daily income Intern', datetime('now', '-1 day')),
('tx-7', 'user-demo-5', 'RECHARGE', 96000, 'SUCCESS', 'Upgraded to P5', datetime('now', '-10 days'));

-- Insert demo announcements
INSERT INTO announcements (id, title, content, type) VALUES
('ann-1', 'Welcome to VIP Platform!', 'Start your earning journey today with our professional membership system.', 'info'),
('ann-2', 'New P9 Level Available', 'Unlock the highest earning potential with our new P9 membership level.', 'success'),
('ann-3', 'Demo Mode Active', 'This is a demonstration platform. No real payments are processed.', 'warning');
