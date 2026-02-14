import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// --- CONNECT TO MARIADB (Updated with your settings) ---
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',            // No password, as we tested in the terminal
    database: 'mental_health' // The database you just created
};

// --- SAVE MOOD TO DATABASE ---
app.post('/mood', async (req, res) => {
    const { full_name, mood_text } = req.body;
    
    try {
        const connection = await mysql.createConnection(dbConfig);
        
        // Inserts data into the 'moods' table you just created
        const [result] = await connection.execute(
            'INSERT INTO moods (full_name, mood_text) VALUES (?, ?)', 
            [full_name, mood_text]
        );

        console.log(`✅ Saved to MariaDB! ID: ${result.insertId}`);
        await connection.end();

        // Send response back to Vue app
        res.json({
            ai_message: `Hi ${full_name}, I've recorded your feeling of '${mood_text}' in the database. Take a deep breath!`
        });

    } catch (err) {
        console.error("❌ Database Error:", err.message);
        res.status(500).json({ error: "Could not save to database." });
    }
});

app.listen(3000, () => console.log("🚀 Server & MariaDB linked on port 3000"));