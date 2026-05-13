import db from '../config/db.config.js';

//create pantry item 
class PantryItem{
    static async create(userId, itemData){
        const {name, quantity, unit, category, expiry_date, is_running_low=false}= itemData;

        const result = await db.query(
            `INSERT INTO pantry_items 
            (userId, name, quantity, unit, category, expiry_date, is_running_low)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [userId, name, quantity, unit, category, expiry_date, is_running_low]
        );
        return result.rows[0];
    }
}