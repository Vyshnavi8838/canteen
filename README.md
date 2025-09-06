# Canteen Management System

A comprehensive canteen management system that allows students to place food orders in advance and staff to manage orders efficiently.

## Features

### For Students:
- **User Registration & Login**: Secure authentication system with student ID
- **Daily Menu Browsing**: View today's available menu items organized by categories
- **Shopping Cart**: Add items to cart with quantity controls
- **Order Placement**: Place orders for lunch/dinner with pickup time
- **Order Cutoff Time**: Orders automatically close 1 hour before meal times
- **Order Tracking**: View order history and status updates
- **Order Receipts**: Each order gets a unique order number for pickup

### For Staff/Admin:
- **Daily Menu Management**: Set which items are available each day
- **Order Management**: View all pending orders and update status
- **Order Status Updates**: Mark orders as confirmed, ready, or completed
- **Customer Information**: View customer details for each order

### Security Features:
- Password hashing with bcrypt
- Session-based authentication
- Role-based access control (student/admin)
- Input validation and sanitization

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

3. **Access the Application**:
   Open your browser and go to: `http://localhost:3000`

## Default Login Credentials

### Admin Account:
- **Username**: admin
- **Password**: admin123

### Student Account:
Students need to register first using the registration form.

## Database

The system uses SQLite database (`canteen.db`) which is automatically created when you first run the server. The database includes:

- Users table (students and admin)
- Menu items with categories and pricing
- Daily menu availability
- Orders and order items
- Order status tracking

## Sample Menu Items

The system comes pre-loaded with sample menu items including:
- **Main Course**: Chicken Biryani, Vegetable Curry, Dal Rice
- **Snacks**: Chicken Sandwich, Veg Burger, French Fries  
- **Beverages**: Coca Cola, Orange Juice, Tea, Coffee

## Order Process

1. **Student Login**: Students log in with their credentials
2. **Browse Menu**: View today's available items organized by category
3. **Add to Cart**: Select items and quantities
4. **Set Pickup Time**: Choose lunch or dinner with specific pickup time
5. **Place Order**: Submit order and receive order number
6. **Order Confirmation**: Staff can view and confirm orders
7. **Pickup**: Students collect food using their order number

## Order Cutoff Logic

- Orders for lunch close at 11:00 AM (1 hour before)
- Orders for dinner close at 6:00 PM (1 hour before)
- System displays warning when cutoff time is active

## API Endpoints

### Authentication:
- `POST /api/register` - Register new user
- `POST /api/login` - User login
- `POST /api/logout` - User logout

### Menu:
- `GET /api/menu` - Get today's menu
- `POST /api/menu/daily` - Update daily menu (admin only)

### Orders:
- `GET /api/orders` - Get user orders (or all orders for admin)
- `POST /api/orders` - Place new order
- `PUT /api/orders/:id/status` - Update order status (admin only)

### User:
- `GET /api/user/profile` - Get user profile

## Technologies Used

- **Backend**: Node.js, Express.js, SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Bootstrap 5
- **Authentication**: bcrypt, express-session
- **Database**: SQLite with sqlite3 package
- **UI Icons**: Font Awesome 6

## File Structure

```
canteen/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── canteen.db             # SQLite database (auto-created)
├── public/
│   ├── index.html         # Main HTML file
│   └── app.js             # Frontend JavaScript
└── README.md              # This file
```

## Usage Instructions

### For Students:
1. Register with username, email, student ID, and password
2. Login to access the dashboard
3. Browse today's menu items
4. Add desired items to cart
5. Set pickup time and place order
6. Track order status in "My Orders" tab
7. Collect food using order number during pickup time

### For Admin/Staff:
1. Login with admin credentials
2. Use "Manage Menu" tab to set daily available items
3. Use "Orders" tab to view all pending orders
4. Update order status as orders are processed:
   - **Pending**: Order received
   - **Confirmed**: Order confirmed by staff
   - **Ready**: Order prepared and ready for pickup
   - **Completed**: Order collected by student

## Customization

You can easily customize:
- Menu items by modifying the database
- Cutoff times by updating the logic in `app.js`
- Styling by modifying the CSS in `index.html`
- Add more user roles or features as needed

## Support

If you encounter any issues:
1. Check that all dependencies are installed
2. Ensure the server is running on port 3000
3. Check the browser console for any JavaScript errors
4. Verify database permissions

## License

MIT License - Feel free to use and modify as needed.
