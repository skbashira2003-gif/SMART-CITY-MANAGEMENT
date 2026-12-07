import db from "../config/db.js";

// Get all services
export const getServices = async (req, res) => {
    try {
        const [services] = await db.query(
            "SELECT * FROM services ORDER BY id DESC"
        );

        res.json(services);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Add new service
export const addService = async (req, res) => {
    try {
        const { service_name, description } = req.body;

        if (!service_name) {
            return res.status(400).json({
                message: "Service name is required"
            });
        }

        const [result] = await db.query(
            "INSERT INTO services (service_name, description) VALUES (?, ?)",
            [service_name, description || null]
        );

        res.status(201).json({
            success: true,
            message: "Service added successfully",
            service_id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete service
export const deleteService = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM services WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.json({
            success: true,
            message: "Service deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};