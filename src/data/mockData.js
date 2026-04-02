// Mock transaction data — 60 entries spanning last 6 months

const generateId = () => Math.random().toString(36).substr(2, 9)

const now = new Date(2026, 3, 2) // April 2, 2026

const d = (monthsAgo, day) => {
  const date = new Date(now)
  date.setMonth(date.getMonth() - monthsAgo)
  date.setDate(day)
  return date.toISOString().split('T')[0]
}

export const INITIAL_TRANSACTIONS = [
  // === April 2026 (current month) ===
  { id: generateId(), date: d(0, 1), merchant: 'Monthly Salary', description: 'April salary credit', amount: 95000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(0, 1), merchant: 'Reliance Fresh', description: 'Monthly groceries', amount: 3420, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(0, 2), merchant: 'Swiggy', description: 'Lunch order', amount: 280, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(0, 2), merchant: 'Amazon Pay', description: 'Online shopping', amount: 2800, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(0, 2), merchant: 'Freelance Client', description: 'Website design project', amount: 18000, category: 'Freelance', type: 'income' },

  // === March 2026 ===
  { id: generateId(), date: d(1, 1), merchant: 'Monthly Salary', description: 'March salary credit', amount: 95000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(1, 2), merchant: 'HDFC Credit Card', description: 'Monthly bill payment', amount: 12400, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(1, 3), merchant: 'Zomato', description: 'Dinner order', amount: 640, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(1, 5), merchant: 'Ola Cabs', description: 'Airport transfer', amount: 820, category: 'Transport', type: 'expense' },
  { id: generateId(), date: d(1, 7), merchant: 'Netflix', description: 'Monthly subscription', amount: 649, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: d(1, 8), merchant: 'Zepto', description: 'Grocery delivery', amount: 1890, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(1, 9), merchant: 'Freelance Client', description: 'Mobile app UI design', amount: 22000, category: 'Freelance', type: 'income' },
  { id: generateId(), date: d(1, 10), merchant: 'Apollo Pharmacy', description: 'Medicines', amount: 780, category: 'Health', type: 'expense' },
  { id: generateId(), date: d(1, 12), merchant: 'Uber', description: 'Daily commute', amount: 340, category: 'Transport', type: 'expense' },
  { id: generateId(), date: d(1, 14), merchant: 'Myntra', description: 'Clothing purchase', amount: 3200, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(1, 15), merchant: 'BookMyShow', description: 'Movie tickets x2', amount: 560, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: d(1, 18), merchant: 'SBI Mutual Fund', description: 'SIP investment', amount: 10000, category: 'Investment', type: 'expense' },
  { id: generateId(), date: d(1, 20), merchant: 'Nykaa', description: 'Personal care', amount: 1150, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(1, 25), merchant: 'Eating Out', description: 'Restaurant lunch', amount: 920, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(1, 28), merchant: 'Gym Membership', description: 'Monthly gym fee', amount: 1500, category: 'Health', type: 'expense' },

  // === February 2026 ===
  { id: generateId(), date: d(2, 1), merchant: 'Monthly Salary', description: 'February salary credit', amount: 95000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(2, 3), merchant: 'Swiggy', description: 'Grocery delivery', amount: 1650, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(2, 5), merchant: 'Ola Cabs', description: 'Weekly commute', amount: 1200, category: 'Transport', type: 'expense' },
  { id: generateId(), date: d(2, 6), merchant: 'Spotify', description: 'Music subscription', amount: 119, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: d(2, 8), merchant: 'D-Mart', description: 'Household groceries', amount: 2840, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(2, 10), merchant: 'Freelance Client', description: 'Dashboard design', amount: 15000, category: 'Freelance', type: 'income' },
  { id: generateId(), date: d(2, 12), merchant: 'Decathlon', description: 'Sports equipment', amount: 4500, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(2, 14), merchant: 'Valentine Dinner', description: 'Restaurant special', amount: 2800, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(2, 16), merchant: 'Max Life Insurance', description: 'Life insurance premium', amount: 8200, category: 'Health', type: 'expense' },
  { id: generateId(), date: d(2, 18), merchant: 'SBI Mutual Fund', description: 'SIP investment', amount: 10000, category: 'Investment', type: 'expense' },
  { id: generateId(), date: d(2, 20), merchant: 'Amazon', description: 'Electronics accessories', amount: 1890, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(2, 22), merchant: 'Uber Eats', description: 'Dinner delivery', amount: 480, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(2, 25), merchant: 'PVR Cinemas', description: 'Movie outing', amount: 720, category: 'Entertainment', type: 'expense' },

  // === January 2026 ===
  { id: generateId(), date: d(3, 1), merchant: 'Monthly Salary', description: 'January salary credit', amount: 95000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(3, 2), merchant: 'Bonus Credit', description: 'Year-end performance bonus', amount: 25000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(3, 3), merchant: 'BigBasket', description: 'Monthly groceries', amount: 3100, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(3, 5), merchant: 'Rapido', description: 'Bike taxi', amount: 180, category: 'Transport', type: 'expense' },
  { id: generateId(), date: d(3, 8), merchant: 'New Year Shopping', description: 'Clothes & accessories', amount: 6700, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(3, 10), merchant: 'Netflix', description: 'Monthly subscription', amount: 649, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: d(3, 12), merchant: 'Fortis Hospital', description: 'Health checkup', amount: 2400, category: 'Health', type: 'expense' },
  { id: generateId(), date: d(3, 15), merchant: 'SBI Mutual Fund', description: 'SIP investment', amount: 10000, category: 'Investment', type: 'expense' },
  { id: generateId(), date: d(3, 18), merchant: 'Zomato', description: 'Weekend dining', amount: 1150, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(3, 20), merchant: 'Meesho', description: 'Online shopping', amount: 890, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(3, 22), merchant: 'IRCTC', description: 'Train tickets', amount: 1480, category: 'Transport', type: 'expense' },

  // === December 2025 ===
  { id: generateId(), date: d(4, 1), merchant: 'Monthly Salary', description: 'December salary credit', amount: 95000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(4, 5), merchant: 'Christmas Shopping', description: 'Gifts and decorations', amount: 8500, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(4, 8), merchant: 'IndiGo Airlines', description: 'Holiday flight tickets', amount: 14200, category: 'Transport', type: 'expense' },
  { id: generateId(), date: d(4, 10), merchant: 'Resort Booking', description: 'Vacation accommodation', amount: 18000, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: d(4, 12), merchant: 'Freelance Client', description: 'Year-end branding project', amount: 30000, category: 'Freelance', type: 'income' },
  { id: generateId(), date: d(4, 15), merchant: 'D-Mart', description: 'Groceries', amount: 2650, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(4, 20), merchant: 'SBI Mutual Fund', description: 'SIP investment', amount: 10000, category: 'Investment', type: 'expense' },
  { id: generateId(), date: d(4, 25), merchant: 'Restaurant Dining', description: 'Christmas dinner', amount: 3200, category: 'Food', type: 'expense' },

  // === November 2025 ===
  { id: generateId(), date: d(5, 1), merchant: 'Monthly Salary', description: 'November salary credit', amount: 95000, category: 'Salary', type: 'income' },
  { id: generateId(), date: d(5, 3), merchant: 'Flipkart Big Billion', description: 'Sale shopping', amount: 7800, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: d(5, 6), merchant: 'Zomato', description: 'Food delivery', amount: 760, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(5, 8), merchant: 'Uber', description: 'Monthly commute', amount: 2100, category: 'Transport', type: 'expense' },
  { id: generateId(), date: d(5, 11), merchant: 'HDFC Life', description: 'Insurance premium', amount: 5400, category: 'Health', type: 'expense' },
  { id: generateId(), date: d(5, 15), merchant: 'SBI Mutual Fund', description: 'SIP investment', amount: 10000, category: 'Investment', type: 'expense' },
  { id: generateId(), date: d(5, 18), merchant: 'Netflix', description: 'Monthly subscription', amount: 649, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: d(5, 20), merchant: 'Consultant Fee', description: 'Marketing consultation', amount: 8000, category: 'Freelance', type: 'income' },
  { id: generateId(), date: d(5, 22), merchant: 'BigBasket', description: 'Groceries', amount: 2300, category: 'Food', type: 'expense' },
  { id: generateId(), date: d(5, 25), merchant: 'Cure.fit', description: 'Annual gym membership', amount: 12000, category: 'Health', type: 'expense' },
]
