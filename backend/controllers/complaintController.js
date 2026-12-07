
import db from "../config/db.js";

// GET all complaints
export const getComplaints = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM complaints ORDER BY created_at DESC"
        );

        res.status(200).json(rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE complaint
export const createComplaint = async (req, res) => {
    try {
        const {
            citizen_name,
            mobile_number,
            category,
            description,
            location
        } = req.body;

        if (
            !citizen_name ||
            !mobile_number ||
            !category ||
            !description ||
            !location
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        const [result] = await db.query(
            `INSERT INTO complaints
            (citizen_name, mobile_number, category, description, location)
            VALUES (?, ?, ?, ?, ?)`,
            [
                citizen_name,
                mobile_number,
                category,
                description,
                location
            ]
        );

        res.status(201).json({
            success: true,
            message: "Complaint submitted successfully!",
            complaint_id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE complaint status
export const updateComplaintStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint status"
            });
        }

        const [result] = await db.query(
            "UPDATE complaints SET status = ? WHERE complaint_id = ?",
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        res.json({
            success: true,
            message: "Complaint status updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
