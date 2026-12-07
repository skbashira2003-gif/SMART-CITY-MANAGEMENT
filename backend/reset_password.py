
from getpass import getpass
from config.db import get_db_connection
from werkzeug.security import generate_password_hash

email = input("Enter your registered email: ").strip().lower()
password = getpass("Enter your new password: ")

if len(password) < 6:
    print("Password must contain at least 6 characters.")
    raise SystemExit

conn = None
cursor = None

try:
    conn = get_db_connection()
    cursor = conn.cursor()

    hashed_password = generate_password_hash(password)

    cursor.execute(
        "UPDATE users SET password = %s WHERE email = %s",
        (hashed_password, email)
    )

    conn.commit()

    if cursor.rowcount == 1:
        print("Password updated successfully!")
    else:
        print("Email not found. Please check your registered email.")

except Exception as e:
    if conn:
        conn.rollback()
    print("Error:", e)

finally:
    if cursor:
        cursor.close()
    if conn:
        conn.close()
