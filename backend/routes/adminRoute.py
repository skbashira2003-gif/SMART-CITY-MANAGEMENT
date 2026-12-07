
from flask import Blueprint, request, jsonify
from config.db import get_db_connection

admin_bp = Blueprint(
    "admin",
    __name__,
    url_prefix="/api/admin"
)


@admin_bp.route("/users/count", methods=["GET"])
def get_users_count():
    conn = None
    cursor = None

    try:
        user_id = request.args.get("user_id")

        if not user_id:
            return jsonify({"message": "User ID required"}), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT role FROM users WHERE user_id = %s",
            (user_id,)
        )
        user = cursor.fetchone()

        if not user or user["role"] != "admin":
            return jsonify({"message": "Admin access required"}), 403

        cursor.execute("SELECT COUNT(*) AS total_users FROM users")
        result = cursor.fetchone()

        return jsonify({
            "total_users": result["total_users"]
        }), 200

    except Exception as e:
        return jsonify({"message": str(e)}), 500

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
