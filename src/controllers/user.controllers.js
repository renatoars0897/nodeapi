import {pool} from "../db.js";



export const getUsers=async (req, res) => {

    const {rows}=await pool.query('SELECT * FROM users');
    
    res.json(rows) ;
}

export const getUserById=async (req, res) => {
    const {id} = req.params;
    const {rows}=await pool.query('SELECT * FROM users WHERE id=$1',[id]);
   

    if (rows.length===0){
        return res.status(404).json({
            message: "Usuario no encontrado"
        });
    }

    return res.json(rows);
}

export const createUser=async (req, res) => {
    try {
        const {name, email} = req.body;

        const {rows} = await pool.query('INSERT INTO users (name, email) VALUES ($1, $2)', [name, email]);
        console.log(rows);
        return res.json(rows[0]);
    } catch (error) {
        console.log(error)
        if (error.code === '23505') {
            return res.status(409).json({
                message: "El email ya existe"
            });
        }
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

export const deleteUser=async (req, res) => {
    const {id} = req.params;
    const {rows,rowCount} = await pool.query('DELETE FROM users WHERE id=$1 RETURNING *',[id]);
    console.log(rows)
    if (rowCount.length===0){
        return res.status(404).json({
            message: "Usuario no encontrado"
        });
    }

    return res.json({message: "Usuario eliminado"});
}

export const updateUser=async(req, res) => {
    const {id} = req.params;
    const {name, email} = req.body;

    const result = await pool.query('UPDATE users SET name=$1, email=$2 WHERE id=$3',[name, email, id]);
    console.log(result);
    return res.json({message: "Usuario actualizado"});
}