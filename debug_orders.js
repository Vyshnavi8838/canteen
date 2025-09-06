// Debug script to check orders and items
const sqlite3 = require('sqlite3').verbose();

console.log('🔍 Debugging Orders and Items...\n');

const db = new sqlite3.Database('canteen.db');

// Check orders table
console.log('📋 Checking orders table:');
db.all("SELECT * FROM orders", (err, orders) => {
    if (err) {
        console.log('❌ Error:', err.message);
        return;
    }
    
    console.log(`✅ Found ${orders.length} orders:`);
    orders.forEach((order, index) => {
        console.log(`   ${index + 1}. Order #${order.order_number} - User: ${order.user_id} - Amount: ₹${order.total_amount}`);
    });
    
    if (orders.length > 0) {
        const firstOrderId = orders[0].id;
        console.log(`\n🔍 Checking items for order ID ${firstOrderId}:`);
        
        // Check order_items table
        db.all("SELECT * FROM order_items WHERE order_id = ?", [firstOrderId], (err, items) => {
            if (err) {
                console.log('❌ Error getting order items:', err.message);
                return;
            }
            
            console.log(`✅ Found ${items.length} items for order ${firstOrderId}:`);
            items.forEach((item, index) => {
                console.log(`   ${index + 1}. Menu Item ID: ${item.menu_item_id} - Quantity: ${item.quantity} - Price: ₹${item.price}`);
            });
            
            // Check menu_items table
            console.log('\n🍽️ Checking menu items:');
            db.all("SELECT * FROM menu_items", (err, menuItems) => {
                if (err) {
                    console.log('❌ Error getting menu items:', err.message);
                    return;
                }
                
                console.log(`✅ Found ${menuItems.length} menu items:`);
                menuItems.slice(0, 5).forEach((item, index) => {
                    console.log(`   ${index + 1}. ${item.name} - ₹${item.price} - Category: ${item.category}`);
                });
                
                // Test the join query
                console.log('\n🔗 Testing join query:');
                const joinQuery = `SELECT oi.*, mi.name, mi.category 
                                 FROM order_items oi 
                                 JOIN menu_items mi ON oi.menu_item_id = mi.id 
                                 WHERE oi.order_id = ?`;
                
                db.all(joinQuery, [firstOrderId], (err, joinResults) => {
                    if (err) {
                        console.log('❌ Join query error:', err.message);
                    } else {
                        console.log(`✅ Join query successful - Found ${joinResults.length} results:`);
                        joinResults.forEach((item, index) => {
                            console.log(`   ${index + 1}. ${item.name} x${item.quantity} - ₹${item.price} - Category: ${item.category}`);
                        });
                    }
                    
                    db.close();
                });
            });
        });
    } else {
        console.log('❌ No orders found in database');
        db.close();
    }
});
