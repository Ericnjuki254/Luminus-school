export const adminData = [
  { id: 1, username: "superadmin", email: "admin@school.edu", role: "Super Admin", status: "Active", created_at: "2024-01-15" },
  { id: 2, username: "johndoe", email: "john@school.edu", role: "Editor", status: "Active", created_at: "2024-02-20" },
  { id: 3, username: "janedoe", email: "jane@school.edu", role: "Viewer", status: "Inactive", created_at: "2024-03-10" },
  { id: 4, username: "mikeadmin", email: "mike@school.edu", role: "Editor", status: "Active", created_at: "2024-04-05" },
];

export const dateTimeData = [
  { id: 1, label: "Semester Start", date_value: "2024-09-01", time_value: "08:00:00", timezone: "EST", is_active: true },
  { id: 2, label: "Midterm Exam", date_value: "2024-10-15", time_value: "10:00:00", timezone: "EST", is_active: true },
  { id: 3, label: "Final Exam", date_value: "2024-12-20", time_value: "14:00:00", timezone: "EST", is_active: false },
  { id: 4, label: "Registration Deadline", date_value: "2024-08-15", time_value: "23:59:59", timezone: "PST", is_active: true },
];

export const payDateTimeData = [
  { id: 1, transaction_id: "TXN-001", payment_date: "2024-09-01", due_date: "2024-09-15", grace_period: 7, status: "Paid" },
  { id: 2, transaction_id: "TXN-002", payment_date: "2024-09-05", due_date: "2024-09-20", grace_period: 5, status: "Pending" },
  { id: 3, transaction_id: "TXN-003", payment_date: "2024-09-10", due_date: "2024-09-25", grace_period: 7, status: "Overdue" },
  { id: 4, transaction_id: "TXN-004", payment_date: "2024-09-12", due_date: "2024-09-30", grace_period: 3, status: "Paid" },
];

export const studentNameData = [
  { id: 1, first_name: "Alice", last_name: "Johnson", email: "alice@student.edu", enrollment_date: "2024-09-01", status: "Enrolled" },
  { id: 2, first_name: "Bob", last_name: "Smith", email: "bob@student.edu", enrollment_date: "2024-09-02", status: "Enrolled" },
  { id: 3, first_name: "Charlie", last_name: "Brown", email: "charlie@student.edu", enrollment_date: "2024-09-03", status: "Dropped" },
  { id: 4, first_name: "Diana", last_name: "Prince", email: "diana@student.edu", enrollment_date: "2024-09-01", status: "Enrolled" },
];

export const studentProgressData = [
  { id: 1, student_id: 1, course_id: "CS101", completion_percentage: 85, last_accessed: "2024-09-20", status: "In Progress" },
  { id: 2, student_id: 2, course_id: "CS101", completion_percentage: 42, last_accessed: "2024-09-19", status: "In Progress" },
  { id: 3, student_id: 4, course_id: "MATH201", completion_percentage: 100, last_accessed: "2024-09-18", status: "Completed" },
  { id: 4, student_id: 1, course_id: "ENG102", completion_percentage: 12, last_accessed: "2024-09-21", status: "In Progress" },
];

export const tokenSystemData = [
  { id: 1, user_id: 1, token_balance: 450, total_earned: 1000, total_spent: 550, last_updated: "2024-09-21" },
  { id: 2, user_id: 2, token_balance: 120, total_earned: 500, total_spent: 380, last_updated: "2024-09-20" },
  { id: 3, user_id: 4, token_balance: 890, total_earned: 1200, total_spent: 310, last_updated: "2024-09-21" },
  { id: 4, user_id: 3, token_balance: 0, total_earned: 200, total_spent: 200, last_updated: "2024-09-15" },
];

export const transactionLogData = [
  { id: 1, transaction_id: "TXN-001", action: "Created", performed_by: "superadmin", timestamp: "2024-09-01 10:00:00", details: "Initial payment recorded" },
  { id: 2, transaction_id: "TXN-001", action: "Updated", performed_by: "johndoe", timestamp: "2024-09-02 14:30:00", details: "Status changed to Paid" },
  { id: 3, transaction_id: "TXN-002", action: "Created", performed_by: "superadmin", timestamp: "2024-09-05 09:15:00", details: "New pending transaction" },
  { id: 4, transaction_id: "TXN-003", action: "Deleted", performed_by: "janedoe", timestamp: "2024-09-12 16:45:00", details: "Duplicate entry removed" },
];

export const transactionsData = [
  { id: 1, user_id: 1, amount: 150.00, type: "Payment", status: "Completed", description: "Tuition Fall 2024", created_at: "2024-09-01" },
  { id: 2, user_id: 2, amount: 75.50, type: "Refund", status: "Processing", description: "Lab fee adjustment", created_at: "2024-09-05" },
  { id: 3, user_id: 4, amount: 200.00, type: "Payment", status: "Completed", description: "Tuition Fall 2024", created_at: "2024-09-03" },
  { id: 4, user_id: 1, amount: 25.00, type: "Fee", status: "Pending", description: "Late registration fee", created_at: "2024-09-10" },
];