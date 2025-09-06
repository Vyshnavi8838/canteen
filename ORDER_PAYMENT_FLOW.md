# 🍽️ Complete Order & Payment Flow Guide

## 📋 **How Items Become Orders - Step by Step**

### **Step 1: Browse Menu**
1. **Login as Student** → Go to "Menu" tab
2. **View Available Items** → Items are loaded from database
3. **See Categories** → Main Course, Snacks, Beverages
4. **Check Prices** → Each item shows price

### **Step 2: Add Items to Cart**
1. **Click "Add to Cart"** on any item
2. **Item Added** → Appears in cart with quantity 1
3. **Adjust Quantity** → Use +/- buttons to change amount
4. **View Cart Total** → See running total price

### **Step 3: Configure Order**
1. **Go to "Cart" tab**
2. **Select Order Type** → Lunch or Dinner
3. **Set Pickup Time** → Choose when to collect
4. **Select Payment Method** → Cash/Card/UPI/Wallet

### **Step 4: Place Order**
1. **Click "Place Order"** button
2. **System Creates Order** → Generates unique order number (ORD-XXXXXXXX)
3. **Items Saved** → All cart items stored in database
4. **Order Confirmed** → Success message with order number

---

## 💳 **Payment Process - How It Works**

### **Payment Method Selection:**

#### **Option 1: Cash on Pickup**
1. **Select "Cash"** in payment method
2. **Place Order** → Order created with "pending" payment status
3. **Pay at Pickup** → Student pays when collecting order
4. **Staff Updates** → Admin marks payment as "paid"

#### **Option 2: Card/UPI/Wallet (Online Payment)**
1. **Select Payment Method** → Card/UPI/Wallet
2. **Place Order** → Order created with "pending" payment status
3. **Payment Modal Opens** → Automatically after order placement
4. **Enter Transaction ID** → Student enters payment reference
5. **Confirm Payment** → Payment status updated to "paid"

---

## 🔄 **Complete Flow Diagram**

```
📱 STUDENT ACTIONS                    🖥️ SYSTEM ACTIONS
─────────────────────────────────────────────────────────

1. Login as Student
   ↓
2. Browse Menu
   ↓
3. Add Items to Cart
   ↓
4. Go to Cart Tab
   ↓
5. Select Order Type (Lunch/Dinner)
   ↓
6. Set Pickup Time
   ↓
7. Select Payment Method
   ↓
8. Click "Place Order"
   ↓
   → System generates Order Number (ORD-XXXXXXXX)
   → Items saved to database
   → Order created with "pending" status
   ↓
9. Payment Processing:
   
   IF Cash Payment:
   → Order created with "pending" payment
   → Student pays at pickup
   → Staff updates payment status
   
   IF Online Payment:
   → Payment modal opens
   → Student enters transaction ID
   → Payment status updated to "paid"
   ↓
10. Order Appears in "My Orders"
    → Shows order number
    → Shows payment status
    → Shows order status
    → Shows "Pay Now" button (if pending)
    → Shows "Receipt" button
    → Shows "Reorder" button
```

---

## 📊 **Database Flow**

### **When Order is Placed:**

1. **Orders Table:**
   ```sql
   INSERT INTO orders (
       user_id, order_number, total_amount, 
       order_type, pickup_time, payment_method, 
       payment_status, created_at
   )
   ```

2. **Order Items Table:**
   ```sql
   INSERT INTO order_items (
       order_id, menu_item_id, quantity, price
   )
   ```

### **When Payment is Made:**

1. **Update Orders Table:**
   ```sql
   UPDATE orders SET 
       payment_status = 'paid',
       payment_reference = 'PAY-XXXXXXXX',
       payment_date = CURRENT_TIMESTAMP
   WHERE id = ?
   ```

---

## 🎯 **Order Status Flow**

### **Order Statuses:**
1. **Pending** → Order received, waiting for confirmation
2. **Confirmed** → Order confirmed by staff
3. **Ready** → Order prepared and ready for pickup
4. **Completed** → Order collected by student

### **Payment Statuses:**
1. **Pending** → Payment not yet made
2. **Paid** → Payment completed

---

## 💡 **How to Test the Complete Flow**

### **Test Scenario:**

1. **Register Student Account:**
   - Username: `teststudent`
   - Email: `test@example.com`
   - Student ID: `STU001`
   - Password: `password123`

2. **Place Order:**
   - Add "Chicken Biryani" to cart
   - Add "Veg Burger" to cart
   - Go to Cart tab
   - Select "Lunch" as order type
   - Set pickup time (2 hours from now)
   - Select "Cash" as payment method
   - Click "Place Order"

3. **Check Order:**
   - Go to "My Orders" tab
   - See your order with order number
   - Payment status: "pending"
   - Order status: "pending"

4. **Test Payment (if not cash):**
   - Click "Pay Now" button
   - Select payment method
   - Enter transaction ID
   - Confirm payment
   - Payment status changes to "paid"

5. **View Receipt:**
   - Click "Receipt" button
   - See complete receipt with token
   - Print receipt if needed

---

## 🔧 **Technical Details**

### **Order Creation Process:**
```javascript
// 1. Validate cart items
if (cart.length === 0) return error;

// 2. Calculate total
let totalAmount = 0;
cart.forEach(item => {
    totalAmount += item.price * item.quantity;
});

// 3. Generate order number
const orderNumber = 'ORD-' + uuidv4().substring(0, 8).toUpperCase();

// 4. Save to database
db.run(`INSERT INTO orders (...) VALUES (...)`, [...], function(err) {
    if (err) return error;
    
    // 5. Save order items
    const orderId = this.lastID;
    cart.forEach(item => {
        db.run(`INSERT INTO order_items (...) VALUES (...)`, [...]);
    });
    
    // 6. Return success
    res.json({ orderNumber, orderId, totalAmount });
});
```

### **Payment Processing:**
```javascript
// 1. Verify order belongs to user
db.get(`SELECT * FROM orders WHERE id = ? AND user_id = ?`, [orderId, userId], (err, order) => {
    if (err || !order) return error;
    
    // 2. Check if already paid
    if (order.payment_status === 'paid') return error;
    
    // 3. Generate payment reference
    const paymentRef = 'PAY-' + uuidv4().substring(0, 8).toUpperCase();
    
    // 4. Update payment status
    db.run(`UPDATE orders SET payment_status = 'paid', payment_reference = ?, payment_date = CURRENT_TIMESTAMP WHERE id = ?`, [paymentRef, orderId], (err) => {
        if (err) return error;
        
        // 5. Return success
        res.json({ message: 'Payment successful', paymentReference: paymentRef });
    });
});
```

---

## 🎉 **Summary**

### **Items → Orders Flow:**
1. **Browse Menu** → See available items
2. **Add to Cart** → Select items and quantities
3. **Configure Order** → Set type, time, payment method
4. **Place Order** → System creates order with unique number
5. **Order Saved** → Items and details stored in database

### **Payment Flow:**
1. **Select Payment Method** → Cash or Online
2. **Place Order** → Order created with pending payment
3. **Process Payment** → Either pay at pickup or online
4. **Update Status** → Payment status updated to paid
5. **Order Ready** → Can be collected with receipt/token

**Your canteen management system handles the complete flow from item selection to order placement to payment processing!** 🍽️💳✨
