
from flask import Blueprint, request, jsonify
from config.db import get_db_connection

complaint_bp = Blueprint(
    "complaints",
    __name__,
    url_prefix="/api/complaints"
)


# GET COMPLAINTS
# Admin gets all complaints; citizen gets own complaints
@complaint_bp.route("/", methods=["GET"])
def get_complaints():
    conn = None
    cursor = None

    try:
        user_id = request.args.get("user_id")
        
        if not user_id:
            return jsonify({"message": "User ID is required"}), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT role FROM users WHERE user_id = %s",
            (user_id,)
        )
        user = cursor.fetchone()

        if not user:
            return jsonify({"message": "User not found"}), 404

        if user["role"] == "admin":
            cursor.execute("""
                SELECT complaint_id, user_id, service_id, title,
                       department, description, location, status, created_at
                FROM complaints
                ORDER BY complaint_id DESC
            """)
        else:
            cursor.execute("""
                SELECT complaint_id, user_id, service_id, title,
                       department, description, location, status, created_at
                FROM complaints
                WHERE user_id = %s
                ORDER BY complaint_id DESC
            """, (user_id,))

        complaints = cursor.fetchall()
        return jsonify(complaints), 200

    except Exception as e:
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


# CREATE COMPLAINT
@complaint_bp.route("/", methods=["POST"])
def create_complaint():
    conn = None
    cursor = None

    try:
        data = request.get_json() or {}

        user_id = data.get("user_id")
        service_id = data.get("service_id") or None
        title = data.get("title")
        department = data.get("department") or "General"
        description = data.get("description")
        location = data.get("location") or None

        if not user_id or not title or not description:
            return jsonify({
                "message": "User ID, title and description are required"
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            "SELECT user_id FROM users WHERE user_id = %s",
            (user_id,)
        )

        if not cursor.fetchone():
            return jsonify({"message": "User not found"}), 404

        cursor.execute("""
            INSERT INTO complaints
            (user_id, service_id, title, department,
             description, location, status)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (
            user_id, service_id, title, department,
            description, location, "Pending"
        ))

        conn.commit()

        return jsonify({
            "message": "Complaint submitted successfully",
            "complaint_id": cursor.lastrowid,
            "status": "Pending"
        }), 201

    except Exception as e:
        if conn:
            conn.rollback()
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


# UPDATE COMPLAINT STATUS (ADMIN ONLY)
@complaint_bp.route("/<int:complaint_id>/status", methods=["PUT"])
def update_complaint_status(complaint_id):
    conn = None
    cursor = None

    try:
        data = request.get_json() or {}

        admin_user_id = data.get("user_id")
        new_status = data.get("status")

        allowed_statuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ]

        if not admin_user_id or new_status not in allowed_statuses:
            return jsonify({
                "message": "Valid admin user ID and complaint status are required"
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT role FROM users WHERE user_id = %s",
            (admin_user_id,)
        )
        admin = cursor.fetchone()

        if not admin or admin["role"] != "admin":
            return jsonify({
                "message": "Access denied. Admin permission required."
            }), 403

        cursor.execute(
            "SELECT complaint_id FROM complaints WHERE complaint_id = %s",
            (complaint_id,)
        )

        if not cursor.fetchone():
            return jsonify({"message": "Complaint not found"}), 404

        cursor.execute("""
            UPDATE complaints
            SET status = %s
            WHERE complaint_id = %s
        """, (new_status, complaint_id))

        conn.commit()

        return jsonify({
            "message": "Complaint status updated successfully",
            "complaint_id": complaint_id,
            "status": new_status
        }), 200

    except Exception as e:
        if conn:
            conn.rollback()
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

