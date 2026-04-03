export default function HomePageSimple() {
  return (
    <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#0b1021", color: "white", padding: "40px 20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "48px", fontWeight: "900", marginBottom: "20px" }}>Taskify</h1>
        <p style={{ fontSize: "18px", marginBottom: "40px", color: "#ccc" }}>
          Welcome to the Cloud-Based Task Manager
        </p>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "40px" }}>
          <button style={{ padding: "12px 24px", fontSize: "16px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
            Start Free
          </button>
          <button style={{ padding: "12px 24px", fontSize: "16px", backgroundColor: "transparent", color: "white", border: "1px solid white", borderRadius: "8px", cursor: "pointer" }}>
            Log In
          </button>
        </div>

        <div style={{ marginTop: "60px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "20px" }}>Features</h2>
          <ul style={{ fontSize: "16px", lineHeight: "1.8" }}>
            <li>✅ User Management - Create and manage team members</li>
            <li>✅ Task Assignment - Assign tasks to individuals or groups</li>
            <li>✅ Task Properties - Set priority, status, and subtasks</li>
            <li>✅ Real-time Updates - Live dashboard and notifications</li>
            <li>✅ Secure Authentication - JWT-based auth with role control</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
