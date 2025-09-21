-- Seed membership levels based on the provided data
INSERT INTO memberships (id, code, name, deposit, recoveryCycle, dailyIncome, tasksPerDay, commissionPerTask, annualIncome, color) VALUES
('intern', 'Intern', 'Intern Level', 0, 4, 80, 5, 16, 0, '#10b981'),
('p1', 'P1', 'Professional Level 1', 2400, 30, 80, 5, 16, 28800, '#f59e0b'),
('p2', 'P2', 'Professional Level 2', 7200, 30, 240, 10, 24, 86400, '#3b82f6'),
('p3', 'P3', 'Professional Level 3', 24000, 30, 800, 16, 50, 288000, '#8b5cf6'),
('p4', 'P4', 'Professional Level 4', 48000, 30, 1600, 20, 80, 576000, '#ec4899'),
('p5', 'P5', 'Professional Level 5', 96000, 30, 3200, 25, 128, 1152000, '#06b6d4'),
('p6', 'P6', 'Professional Level 6', 192000, 30, 6400, 30, 213, 2304000, '#84cc16'),
('p7', 'P7', 'Professional Level 7', 384000, 30, 12800, 35, 365, 4608000, '#f97316'),
('p8', 'P8', 'Professional Level 8', 768000, 30, 25600, 40, 640, 9216000, '#ef4444'),
('p9', 'P9', 'Professional Level 9', 1536000, 30, 51200, 50, 1024, 18432000, '#a855f7');
