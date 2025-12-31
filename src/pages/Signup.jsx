import { useState } from "react";
import { signup } from "../api/auth";
import { Link } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // 복구
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      await signup(email, password, name); // name 전달
      alert("회원가입 성공!");
      window.location.href = "/login";
    } catch (error) {
      console.error(error);
      alert("회원가입 실패");
    }
  };

  return (
    <>
      <style jsx>{`
        /* 위와 동일한 CSS (생략 없음) */
        .signup-container {
          background: #0b0d10;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px;
          font-family: 'Segoe UI', sans-serif;
        }

        .signup-card {
          width: 100%;
          max-width: 400px;
          background: rgba(30, 32, 38, 0.95);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 40px 32px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .curate-cube {
          perspective: 800px;
          width: 40px;
          height: 40px;
          margin: 0 auto 28px;
          filter: drop-shadow(0 0 12px rgba(99, 102, 241, 0.6));
          transition: transform 0.3s ease;
        }
        .curate-cube:hover { transform: scale(1.1); }

        .cube {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          animation: spin 6s infinite linear;
        }

        .face {
          position: absolute;
          width: 32px;
          height: 32px;
          background: rgba(99, 102, 241, 0.1);
          border: 1.5px solid #6366f1;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          backface-visibility: hidden;
          font-size: 11px;
          font-weight: 800;
          color: #c3d6ff;
          text-shadow: 0 0 8px #6366f1;
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.5), inset 0 0 12px rgba(99, 102, 241, 0.1);
        }

        .face::before {
          content: '';
          position: absolute;
          inset: -2px;
          border: 2px solid transparent;
          border-radius: 10px;
          background: linear-gradient(45deg, #6366f1, #8b5cf6) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: pulse 1.8s infinite alternate;
        }

        .front  { transform: translateZ(16px); }
        .back   { transform: rotateY(180deg) translateZ(16px); }
        .right  { transform: rotateY(90deg) translateZ(16px); }
        .left   { transform: rotateY(-90deg) translateZ(16px); }
        .top    { transform: rotateX(90deg) translateZ(16px); }
        .bottom { transform: rotateX(-90deg) translateZ(16px); }

        @keyframes spin {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to   { transform: rotateX(360deg) rotateY(360deg); }
        }
        @keyframes pulse {
          0%   { box-shadow: 0 0 10px rgba(99, 102, 241, 0.5); }
          100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.9), 0 0 30px rgba(139, 92, 246, 0.4); }
        }

        .title {
          text-align: center;
          color: #fff;
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 32px;
        }

        .oauth-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          padding: 14px;
          margin-bottom: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          color: #e2e8f0;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        .oauth-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-1px);
        }
        .oauth-btn svg { width: 20px; height: 20px; }

        .divider {
          text-align: center;
          color: #94a3b8;
          font-size: 14px;
          margin: 24px 0;
          position: relative;
        }
        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          z-index: 0;
        }
        .divider span {
          background: rgba(30, 32, 38, 0.95);
          padding: 0 16px;
          z-index: 1;
          position: relative;
        }

        .input-group { margin-bottom: 16px; }
        .input {
          width: 91%;
          padding: 14px 16px;
          background: rgba(15, 17, 22, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          color: #e2e8f0;
          font-size: 15px;
          outline: none;
          transition: all 0.2s;
        }
        .input::placeholder { color: #64748b; }
        .input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          background: #3b82f6;
          color: white;
          font-weight: 600;
          font-size: 15px;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 24px;
        }
        .submit-btn:hover {
          background: #2563eb;
          transform: translateY(-1px);
        }

        .footer-links {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 13px;
        }
        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
        }
        .footer-links a:hover {
          color: #c3d6ff;
          text-decoration: underline;
        }
        .login-link { color: #3b82f6; font-weight: 500; }
      `}</style>

      <div className="signup-container">
        <div className="signup-card">
          {/* 네온 큐브 로고 */}
          <div className="curate-cube">
            <div className="cube">
              <div className="face front">C</div>
              <div className="face back">U</div>
              <div className="face right">R</div>
              <div className="face left">A</div>
              <div className="face top">T</div>
              <div className="face bottom">E</div>
            </div>
          </div>

          <h1 className="title">Create a Free Account</h1>

          {/* OAuth */}
          <button className="oauth-btn">
            <svg viewBox="0 0 24 24"><path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#EA4335" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#34A853" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#FBBC05" d="M12 6.75c1.63 0 3.06.56 4.21 1.65l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>

          <button className="oauth-btn">
            <svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm-1 15.5c-2.49 0-4.5-2.01-4.5-4.5S8.51 8.5 11 8.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm5.5-9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
            Continue with Apple
          </button>

          <div className="divider"><span>OR</span></div>

          {/* 폼 – name 추가 */}
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Sign Up
            </button>
          </form>

          <div className="footer-links">
            <a href="#">View our Privacy Policy</a>
            <span>Have an account? <Link to="/login" className="login-link">Login</Link></span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;