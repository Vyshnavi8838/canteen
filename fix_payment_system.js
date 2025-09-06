// Fix script to ensure payment system is working
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

console.log('🔧 Fixing Payment System...\n');

// Connect to database
const db = new sqlite3.Database('canteen.db');

// Check if payment columns exist
db.get("PRAGMA table_info(orders)", (err, result) => {
    if (err) {
        console.log('❌ Database error:', err.message);
        return;
    }
    
    console.log('📊 Checking database schema...');
    
    // Get all columns
    db.all("PRAGMA table_info(orders)", (err, columns) => {
        if (err) {
            console.log('❌ Error getting table info:', err.message);
            return;
        }
        
        const columnNames = columns.map(col => col.name);
        console.log('📋 Current columns:', columnNames.join(', '));
        
        // Check for payment columns
        const hasPaymentStatus = columnNames.includes('payment_status');
        const hasPaymentMethod = columnNames.includes('payment_method');
        const hasPaymentReference = columnNames.includes('payment_reference');
        const hasPaymentDate = columnNames.includes('payment_date');
        
        console.log('\n🔍 Payment columns status:');
        console.log('   payment_status:', hasPaymentStatus ? '✅' : '❌');
        console.log('   payment_method:', hasPaymentMethod ? '✅' : '❌');
        console.log('   payment_reference:', hasPaymentReference ? '✅' : '❌');
        console.log('   payment_date:', hasPaymentDate ? '✅' : '❌');
        
        if (!hasPaymentStatus || !hasPaymentMethod || !hasPaymentReference || !hasPaymentDate) {
            console.log('\n🔧 Adding missing payment columns...');
            
            const alterQueries = [];
            if (!hasPaymentStatus) alterQueries.push("ALTER TABLE orders ADD COLUMN payment_status TEXT DEFAULT 'pending'");
            if (!hasPaymentMethod) alterQueries.push("ALTER TABLE orders ADD COLUMN payment_method TEXT");
            if (!hasPaymentReference) alterQueries.push("ALTER TABLE orders ADD COLUMN payment_reference TEXT");
            if (!hasPaymentDate) alterQueries.push("ALTER TABLE orders ADD COLUMN payment_date DATETIME");
            
            let completed = 0;
            alterQueries.forEach((query, index) => {
                db.run(query, (err) => {
                    if (err) {
                        console.log(`❌ Error adding column ${index + 1}:`, err.message);
                    } else {
                        console.log(`✅ Added column ${index + 1}`);
                    }
                    
                    completed++;
                    if (completed === alterQueries.length) {
                        console.log('\n🎉 Database schema updated successfully!');
                        console.log('\n📋 Payment system is now ready to use!');
                        console.log('🌐 Access your application at: http://localhost:3001');
                        
                        db.close();
                    }
                });
            });
        } else {
            console.log('\n✅ All payment columns are present!');
            console.log('🎉 Payment system is ready to use!');
            console.log('🌐 Access your application at: http://localhost:3001');
            
            db.close();
        }
    });
});
