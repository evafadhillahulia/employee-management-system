import "./index.css";

function App() {
  return (
    <div className="container">
      <div className="login-card">

        <div className="left">
          <h1>Employee Management System</h1>

          <p>
            Manage employees, attendance, leave requests,
            departments and reports in one dashboard.
          </p>

          <ul>
            <li>✔ Employee Management</li>
            <li>✔ Attendance Tracking</li>
            <li>✔ Performance Monitoring</li>
            <li>✔ Reports & Analytics</li>
          </ul>
        </div>

        <div className="right">

          <h2>Welcome Back</h2>

          <p>Sign in to continue</p>

          <input type="email" placeholder="Email" />

          <input type="password" placeholder="Password" />

          <button>Sign In</button>

        </div>

      </div>
    </div>
  );
}

export default App;