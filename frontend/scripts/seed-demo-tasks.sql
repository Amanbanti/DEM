-- Insert some demo tasks for existing users
INSERT INTO tasks (id, userId, title, description, amount, videoUrl, thumbnailUrl, completed, completedAt, createdAt) VALUES
('task-1', 'user-demo-1', 'Watch Product Demo Video', 'Complete this product demo video to earn commission', 24, '/placeholder.svg?height=200&width=300', '/placeholder.svg?height=120&width=200', true, datetime('now', '-2 hours'), datetime('now', '-3 hours')),
('task-2', 'user-demo-1', 'Review Marketing Content', 'Review and provide feedback on marketing materials', 24, '/placeholder.svg?height=200&width=300', '/placeholder.svg?height=120&width=200', false, null, datetime('now', '-1 hour')),
('task-3', 'user-demo-2', 'Complete Survey Task', 'Fill out customer satisfaction survey', 50, '/placeholder.svg?height=200&width=300', '/placeholder.svg?height=120&width=200', true, datetime('now', '-1 hour'), datetime('now', '-2 hours')),
('task-4', 'user-demo-3', 'Watch Training Video', 'Complete training module for new features', 16, '/placeholder.svg?height=200&width=300', '/placeholder.svg?height=120&width=200', true, datetime('now', '-30 minutes'), datetime('now', '-1 hour'));
