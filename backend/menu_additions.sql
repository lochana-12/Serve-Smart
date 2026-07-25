-- ============================================
-- SERVE SMART — Menu Expansion (ADD-ONLY)
-- Run this AFTER your original db.sql.
-- It only INSERTs new rows; nothing in your
-- existing schema or data is touched or removed.
-- ============================================

USE servesmart;

INSERT INTO menu (name, category, price, description) VALUES
('Spring Rolls', 'Appetizers', 179.00, 'Crispy rolls stuffed with mixed vegetables'),
('Paneer Tikka', 'Appetizers', 229.00, 'Marinated cottage cheese grilled in tandoor spices'),
('Chicken 65', 'Appetizers', 259.00, 'Spicy deep-fried chicken bites, South Indian style'),
('Nachos Supreme', 'Appetizers', 199.00, 'Loaded nachos with cheese, salsa and jalapenos'),
('Garlic Bread', 'Appetizers', 149.00, 'Toasted bread with garlic butter and herbs'),
('Cheese Jalapeno Poppers', 'Appetizers', 209.00, 'Crispy poppers stuffed with cheese and jalapeno'),
('Butter Chicken', 'Main Course', 349.00, 'Creamy tomato-based curry with tender chicken'),
('Paneer Butter Masala', 'Main Course', 299.00, 'Cottage cheese in a rich buttery tomato gravy'),
('Grilled Chicken Steak', 'Main Course', 399.00, 'Herb-marinated chicken breast, grilled and served with veg'),
('Mushroom Risotto', 'Main Course', 329.00, 'Creamy arborio rice with wild mushrooms and parmesan'),
('Alfredo Pasta', 'Main Course', 289.00, 'Fettuccine tossed in a creamy alfredo sauce'),
('Kadai Paneer', 'Main Course', 279.00, 'Cottage cheese and peppers in a spiced kadai masala'),
('BBQ Chicken Pizza', 'Pizza', 379.00, 'Smoky BBQ chicken, onions, mozzarella'),
('Farmhouse Pizza', 'Pizza', 329.00, 'Loaded with garden-fresh vegetables'),
('Four Cheese Pizza', 'Pizza', 359.00, 'A blend of four melted cheeses'),
('Double Cheese Burger', 'Burgers', 329.00, 'Double patty loaded with melted cheese'),
('Spicy Paneer Burger', 'Burgers', 259.00, 'Crispy paneer patty with spicy mayo'),
('BBQ Bacon Burger', 'Burgers', 349.00, 'Smoky bacon, BBQ sauce, cheddar'),
('Chicken Caesar Wrap', 'Wraps', 229.00, 'Grilled chicken, romaine, caesar dressing in a tortilla'),
('Falafel Wrap', 'Wraps', 199.00, 'Crispy falafel, hummus, fresh veggies'),
('Paneer Tikka Wrap', 'Wraps', 219.00, 'Smoky paneer tikka rolled with mint chutney'),
('Egg Mayo Wrap', 'Wraps', 189.00, 'Boiled egg, mayo and lettuce in a soft tortilla'),
('BBQ Chicken Wrap', 'Wraps', 239.00, 'BBQ chicken, onions and cheese rolled together'),
('Chicken Biryani', 'Rice & Bowls', 329.00, 'Fragrant basmati rice layered with spiced chicken'),
('Veg Biryani', 'Rice & Bowls', 279.00, 'Basmati rice cooked with mixed vegetables and spices'),
('Buddha Bowl', 'Rice & Bowls', 259.00, 'Quinoa, roasted veggies, chickpeas and tahini dressing'),
('Teriyaki Chicken Bowl', 'Rice & Bowls', 299.00, 'Grilled chicken over rice with teriyaki glaze'),
('Mexican Rice Bowl', 'Rice & Bowls', 269.00, 'Rice, beans, corn salsa and jalapeno'),
('Dal Makhani', 'Indian Specials', 219.00, 'Slow-cooked black lentils in a creamy tomato gravy'),
('Chole Bhature', 'Indian Specials', 199.00, 'Spiced chickpea curry with fried bread'),
('Palak Paneer', 'Indian Specials', 249.00, 'Cottage cheese cubes in a creamy spinach gravy'),
('Tandoori Chicken', 'Indian Specials', 329.00, 'Charcoal-grilled chicken marinated in yogurt and spices'),
('Malai Kofta', 'Indian Specials', 259.00, 'Fried paneer dumplings in a rich creamy gravy'),
('Hyderabadi Biryani', 'Indian Specials', 349.00, 'Slow-cooked dum biryani with aromatic spices'),
('French Fries', 'Sides', 129.00, 'Crispy golden fries with a pinch of salt'),
('Onion Rings', 'Sides', 139.00, 'Crunchy battered onion rings'),
('Masala Papad', 'Sides', 79.00, 'Crisp papad topped with onions, tomato and spices'),
('Peri Peri Fries', 'Sides', 149.00, 'Fries tossed in spicy peri peri seasoning'),
('Garlic Mayo Dip', 'Sides', 59.00, 'Creamy garlic mayo dip, perfect with fries'),
('Fruit Salad', 'Salads', 149.00, 'Fresh seasonal fruits, lightly tossed'),
('Sprouts Salad', 'Salads', 129.00, 'Sprouted moong, onion, tomato and lemon dressing'),
('Mango Lassi', 'Beverages', 99.00, 'Chilled yogurt blended with sweet mango'),
('Cold Coffee', 'Beverages', 119.00, 'Blended coffee with milk and ice cream'),
('Fresh Lime Soda', 'Beverages', 69.00, 'Refreshing lime juice with soda'),
('Masala Chai', 'Beverages', 49.00, 'Spiced Indian tea brewed with milk'),
('Gulab Jamun', 'Desserts', 99.00, 'Soft milk dumplings soaked in sugar syrup'),
('Brownie with Ice Cream', 'Desserts', 179.00, 'Warm chocolate brownie topped with vanilla ice cream'),
('Fruit Custard', 'Desserts', 129.00, 'Chilled custard loaded with fresh fruits');
