import fetch from "node-fetch";

const BASE_URL = "http://20.244.56.144/evaluation-service/logs";
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrYW5ha2FnaXJpYWlzaHdhcnlhQGdtYWlsLmNvbSIsImV4cCI6MTc1NjcwMzM2MCwiaWF0IjoxNzU2NzAyNDYwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYzdiZGNlYjktNjFkYy00MGY5LThiYjUtYTdhOTEwYjc2NTZkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiayBhaXNod2FyeWEiLCJzdWIiOiJlODQ2YmFlZS0wNTQ1LTQ2YTYtYTAwNi00NGNiMGIwYjkwNjEifSwiZW1haWwiOiJrYW5ha2FnaXJpYWlzaHdhcnlhQGdtYWlsLmNvbSIsIm5hbWUiOiJrIGFpc2h3YXJ5YSIsInJvbGxObyI6InIyMmVmMDkxIiwiYWNjZXNzQ29kZSI6Ik5KTUtEVyIsImNsaWVudElEIjoiZTg0NmJhZWUtMDU0NS00NmE2LWEwMDYtNDRjYjBiMGI5MDYxIiwiY2xpZW50U2VjcmV0IjoiQVZFU2dSVU1jd0N1ZnBEeCJ9.rFCzx7VN6zbSDkm1aCqfWi087ybfeNGcGie9T4oqK5c"; // replace with token from /auth

export async function Log(
  stack: "backend" | "frontend",
  level: "debug" | "info" | "warn" | "error" | "fatal",
  pkg: string,
  message: string
) {
  const logPayload = { stack, level, package: pkg, message };

  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify(logPayload),
    });

    const data = await response.json();
    console.log("Log response:", data);
  } catch (err) {
    console.error("Failed to send log:", err);
  }
}