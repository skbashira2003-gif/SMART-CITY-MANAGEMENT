
from flask import Flask, jsonify
from flask_cors import CORS

from routes.complaintRoute import complaint_bp
from routes.authRoute import auth_bp
from routes.serviceRoute import service_bp
from routes.adminRoute import admin_bp

app = Flask(__name__)
CORS(app)

# Register all API routes
app.register_blueprint(complaint_bp)
app.register_blueprint(auth_bp)
app.register_blueprint(service_bp)
app.register_blueprint(admin_bp)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Smart City Management Flask API Running"
    })


@app.route("/api/test", methods=["GET"])
def test():
    return jsonify({
        "success": True,
        "message": "Flask Backend Working Successfully"
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)

