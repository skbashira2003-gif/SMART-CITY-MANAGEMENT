
from flask import Blueprint, request, jsonify
from config.db import get_db_connection

service_bp = Blueprint(
    "services",
    __name__,
    url_prefix="/api/services"
)


# GET ALL SERVICES
@service_bp.route("/", methods=["GET"])
def get_services():
    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT service_id, service_name, description,
                   department, status
            FROM services
            ORDER BY service_id DESC
        """)

        return jsonify(cursor.fetchall()), 200

    except Exception as e:
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


# ADD SERVICE
@service_bp.route("/", methods=["POST"])
def add_service():
    conn = None
    cursor = None

    try:
        data = request.get_json() or {}

        service_name = data.get("service_name")
        description = data.get("description", "")
        department = data.get("department", "")
        status = data.get("status", "active")

        if not service_name or not service_name.strip():
            return jsonify({"message": "Service name is required"}), 400

        if status not in ["active", "inactive"]:
            return jsonify({"message": "Invalid service status"}), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            INSERT INTO services
            (service_name, description, department, status)
            VALUES (%s, %s, %s, %s)
        """, (service_name.strip(), description, department, status))

        conn.commit()

        return jsonify({
            "message": "Service added successfully",
            "service_id": cursor.lastrowid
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


# UPDATE SERVICE
@service_bp.route("/<int:service_id>", methods=["PUT"])
def update_service(service_id):
    conn = None
    cursor = None

    try:
        data = request.get_json() or {}

        service_name = data.get("service_name")
        description = data.get("description", "")
        department = data.get("department", "")
        status = data.get("status", "active")

        if not service_name or not service_name.strip():
            return jsonify({"message": "Service name is required"}), 400

        if status not in ["active", "inactive"]:
            return jsonify({"message": "Invalid service status"}), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            UPDATE services
            SET service_name = %s,
                description = %s,
                department = %s,
                status = %s
            WHERE service_id = %s
        """, (service_name.strip(), description, department, status, service_id))

        if cursor.rowcount == 0:
            cursor.execute(
                "SELECT service_id FROM services WHERE service_id = %s",
                (service_id,)
            )
            if not cursor.fetchone():
                return jsonify({"message": "Service not found"}), 404

        conn.commit()

        return jsonify({"message": "Service updated successfully"}), 200

    except Exception as e:
        if conn:
            conn.rollback()
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


# DELETE SERVICE
@service_bp.route("/<int:service_id>", methods=["DELETE"])
def delete_service(service_id):
    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            "DELETE FROM services WHERE service_id = %s",
            (service_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({"message": "Service not found"}), 404

        conn.commit()

        return jsonify({"message": "Service deleted successfully"}), 200

    except Exception as e:
        if conn:
            conn.rollback()
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
