// import React, { useState, useEffect } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade } from "swiper/modules";
// import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
// import "swiper/css";
// import "swiper/css/effect-fade";
// import "./ProfessionalLogin.css";
// import Loginbg from "../../../assets/Loginbg.png";

// function ProfessionalLogin() {
//   const [page, setPage] = useState("login");
//   const [fontColor, setFontColor] = useState("#fff");
//   const [otp, setOtp] = useState(Array(6).fill(""));
//   const [timer, setTimer] = useState(80);
//   const [showNewPassword, setShowNewPassword] = useState(false);

//   // New states for verification
//   const [verificationMethod, setVerificationMethod] = useState("");
//   const [securityQuestion, setSecurityQuestion] = useState("");
//   const [securityAnswer, setSecurityAnswer] = useState("");

//   // Form states
//   const [loginData, setLoginData] = useState({ email: "", password: "" });
//   const [registerData, setRegisterData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });
//   const [forgotEmail, setForgotEmail] = useState("");
//   const [newPasswordData, setNewPasswordData] = useState({
//     password: "",
//     confirmPassword: "",
//   });

//   const bgImages = [
//     "https://img.freepik.com/free-vector/geometric-blue-background-desktop-wallpaper-vector_53876-135927.jpg",
//     "https://i.pinimg.com/736x/eb/6d/37/eb6d37946cfaac928a840f74f147d97a.jpg",
//      "https://img.lovepik.com/bg/20240112/Dazzling-Purple-Geometric-Shapes-Amidst-Enigmatic-Dark-Red-Tunnel-Background_2758801_wh1200.jpg",
//     "https://img.freepik.com/free-vector/geometric-blue-background-desktop-wallpaper-vector_53876-135927.jpg",
//     "https://i.pinimg.com/736x/eb/6d/37/eb6d37946cfaac928a840f74f147d97a.jpg",
//      Loginbg,
//     "https://t4.ftcdn.net/jpg/04/60/71/01/360_F_460710131_YkD6NsivdyYsHupNvO3Y8MPEwxTAhORh.jpg",
//     "https://static.vecteezy.com/system/resources/thumbnails/037/999/247/small_2x/ai-generated-cybersecurity-concept-background-image-generative-ai-photo.jpg",
//     "https://wallpapercave.com/wp/wp5102649.jpg",
//     "https://png.pngtree.com/thumb_back/fh260/background/20230718/pngtree-contemporary-authentic-3d-renderings-of-web-login-page-templates-image_3904126.jpg",
//   ];

//   const handleSlideChange = (swiper) => {
//     setFontColor(swiper.activeIndex % 2 === 0 ? "#fff" : "#000");
//   };

//   // OTP timer
//   useEffect(() => {
//     let countdown;
//     if (page === "otp" && timer > 0) {
//       countdown = setTimeout(() => setTimer((t) => t - 1), 1000);
//     } else if (page === "otp" && timer === 0) {
//       setShowNewPassword(true);
//     }
//     return () => clearTimeout(countdown);
//   }, [page, timer]);

//   const handleOtpChange = (value, index) => {
//     if (/^[0-9]?$/.test(value)) {
//       const updatedOtp = [...otp];
//       updatedOtp[index] = value;
//       setOtp(updatedOtp);
//       if (value && index < otp.length - 1) {
//         document.getElementById(`otp-${index + 1}`).focus();
//       }
//     }
//   };

//   // API Calls
//   const handleLogin = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(loginData),
//       });
//       const data = await res.json();
//       alert(data.message);
//     } catch {
//       alert("Login failed");
//     }
//   };

//   const handleRegister = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(registerData),
//       });
//       const data = await res.json();
//       alert(data.message);
//       if (res.ok) {
//         setRegisterData({ name: "", email: "", password: "" });
//         setPage("login");
//       }
//     } catch {
//       alert("Registration failed");
//     }
//   };

//   const sendOtp = async () => {
//     if (!forgotEmail) {
//       alert("Please enter your email");
//       return;
//     }
//     try {
//       const res = await fetch("http://localhost:5000/api/forgot-password", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email: forgotEmail }),
//       });
//       const data = await res.json();
//       alert(data.message);
//       if (res.ok) {
//         setPage("otp");
//         setTimer(80);
//         setShowNewPassword(false);
//       }
//     } catch {
//       alert("Failed to send OTP");
//     }
//   };

//   const verifySecurityAnswer = async () => {
//     if (!securityQuestion || !securityAnswer) {
//       alert("Please select a question and provide an answer");
//       return;
//     }
//     try {
//       const res = await fetch("http://localhost:5000/api/verify-security", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email: forgotEmail,
//           question: securityQuestion,
//           answer: securityAnswer,
//         }),
//       });
//       const data = await res.json();
//       alert(data.message);
//       if (res.ok) {
//         setShowNewPassword(true);
//         setPage("security-reset");
//       }
//     } catch {
//       alert("Security question verification failed");
//     }
//   };

//   const handleResetPassword = async () => {
//     if (newPasswordData.password !== newPasswordData.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }
//     try {
//       const res = await fetch("http://localhost:5000/api/reset-password", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email: forgotEmail,
//           otp: verificationMethod === "otp" ? otp.join("") : null,
//           password: newPasswordData.password,
//         }),
//       });
//       const data = await res.json();
//       alert(data.message);
//       if (res.ok) {
//         setPage("login");
//         setShowNewPassword(false);
//         setOtp(Array(6).fill(""));
//         setNewPasswordData({ password: "", confirmPassword: "" });
//       }
//     } catch {
//       alert("Failed to reset password");
//     }
//   };

//   return (
//     <div className="auth-container">
//       {/* Background Swiper */}
//       <Swiper
//         modules={[Autoplay, EffectFade]}
//         autoplay={{ delay: 5000 }}
//         effect="fade"
//         loop
//         className="bg-swiper"
//         onSlideChange={handleSlideChange}
//       >
//         {bgImages.map((img, index) => (
//           <SwiperSlide key={index}>
//             <img src={img} alt={`bg-${index}`} className="bg-img" />
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Form Box */}
//       <div className="glass-box" style={{ color: fontColor }}>
//         {/* Login */}
//         {page === "login" && (
//           <>
//             <h2>Professional Login</h2>
//             <div className="input-group">
//               <FaEnvelope className="icon" />
//               <input
//                 type="email"
//                 placeholder="Email"
//                 value={loginData.email}
//                 onChange={(e) =>
//                   setLoginData({ ...loginData, email: e.target.value })
//                 }
//               />
//             </div>
//             <div className="input-group">
//               <FaLock className="icon" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={loginData.password}
//                 onChange={(e) =>
//                   setLoginData({ ...loginData, password: e.target.value })
//                 }
//               />
//             </div>
//             <div className="options">
//               <label className="remember-label">
//                 <input type="checkbox" /> Remember me
//               </label>
//               <button
//                 className="remember-btn"
//                 onClick={() => setPage("forgot")}
//               >
//                 Forgot Password?
//               </button>
//             </div>
//             <button className="login-btn" onClick={handleLogin}>
//               Submit
//             </button>
//             <p>
//               Don’t have an account?{" "}
//               <button className="link-btn" onClick={() => setPage("register")}>
//                 Register
//               </button>
//             </p>
//           </>
//         )}

//         {/* Register */}
//         {page === "register" && (
//           <>
//             <h2>Register</h2>
//             <div className="input-group">
//               <FaUser className="icon" />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={registerData.name}
//                 onChange={(e) =>
//                   setRegisterData({ ...registerData, name: e.target.value })
//                 }
//               />
//             </div>
//             <div className="input-group">
//               <FaEnvelope className="icon" />
//               <input
//                 type="email"
//                 placeholder="Email"
//                 value={registerData.email}
//                 onChange={(e) =>
//                   setRegisterData({ ...registerData, email: e.target.value })
//                 }
//               />
//             </div>
//             <div className="input-group">
//               <FaLock className="icon" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={registerData.password}
//                 onChange={(e) =>
//                   setRegisterData({ ...registerData, password: e.target.value })
//                 }
//               />
//             </div>
//             <button className="login-btn" onClick={handleRegister}>
//               Create Account
//             </button>
//             <p>
//               Already have an account?{" "}
//               <button className="link-btn" onClick={() => setPage("login")}>
//                 Login
//               </button>
//             </p>
//           </>
//         )}

//         {/* Forgot Password */}
//         {page === "forgot" && (
//           <>
//             <h2>Forgot Password</h2>
//             <select
//               value={verificationMethod}
//               onChange={(e) => setVerificationMethod(e.target.value)}
//               className="login-btn"
//             >
//               <option value="">Select Security Type </option>
//               <option value="otp">Send OTP</option>
//               <option value="security">Answer Security Question</option>
//             </select>

//             {/* If OTP chosen → Show Email */}
//             {verificationMethod === "otp" && (
//               <>
//                 <div className="input-group">
//                   <FaEnvelope className="icon" />
//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     value={forgotEmail}
//                     onChange={(e) => setForgotEmail(e.target.value)}
//                   />
//                 </div>
//                 <button className="login-btn" onClick={sendOtp}>
//                   Send OTP
//                 </button>
//               </>
//             )}

//             {/* If Security Question chosen */}
//             {verificationMethod === "security" && (
//               <>
//                 <div className="input-group">
//                   <FaEnvelope className="icon" />
//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     value={forgotEmail}
//                     onChange={(e) => setForgotEmail(e.target.value)}
//                   />
//                 </div>
//                 <div className="input-group">
//                   <select
//                     value={securityQuestion}
//                     onChange={(e) => setSecurityQuestion(e.target.value)}
//                   >
//                     <option value="">Select Security Question</option>
//                     <option value="pet">What is your first pet's name?</option>
//                     <option value="school">
//                       What is your primary school name?
//                     </option>
//                     <option value="city">In which city were you born?</option>
//                   </select>
//                 </div>
//                 <div className="input-group">
//                   <input
//                     type="text"
//                     placeholder="Your Answer"
//                     value={securityAnswer}
//                     onChange={(e) => setSecurityAnswer(e.target.value)}
//                   />
//                 </div>
//                 <button className="login-btn" onClick={verifySecurityAnswer}>
//                   Verify Answer
//                 </button>
//               </>
//             )}
//           </>
//         )}

//         {/* OTP */}
//         {page === "otp" && !showNewPassword && (
//           <>
//             <h2>Enter OTP</h2>
//             <div className="otp-container">
//               {otp.map((digit, index) => (
//                 <input
//                   key={index}
//                   id={`otp-${index}`}
//                   type="text"
//                   maxLength={1}
//                   value={digit}
//                   onChange={(e) => handleOtpChange(e.target.value, index)}
//                 />
//               ))}
//             </div>
//             <p className="timer">Verifying in {timer}s...</p>
//             {timer <= 0 && (
//               <button
//                 className="login-btn"
//                 onClick={() => setShowNewPassword(true)}
//               >
//                 Continue
//               </button>
//             )}
//           </>
//         )}

//         {/* Reset Password */}
//         {showNewPassword && (
//           <>
//             <h2>Reset Password</h2>
//             <div className="input-group">
//               <FaLock className="icon" />
//               <input
//                 type="password"
//                 placeholder="New Password"
//                 value={newPasswordData.password}
//                 onChange={(e) =>
//                   setNewPasswordData({
//                     ...newPasswordData,
//                     password: e.target.value,
//                   })
//                 }
//               />
//             </div>
//             <div className="input-group">
//               <FaLock className="icon" />
//               <input
//                 type="password"
//                 placeholder="Verify New Password"
//                 value={newPasswordData.confirmPassword}
//                 onChange={(e) =>
//                   setNewPasswordData({
//                     ...newPasswordData,
//                     confirmPassword: e.target.value,
//                   })
//                 }
//               />
//             </div>
//             <button className="login-btn" onClick={handleResetPassword}>
//               Update Password
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProfessionalLogin;



import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import "swiper/css";
import "swiper/css/effect-fade";
import "./ProfessionalLogin.css";
import Loginbg from "../../../assets/Loginbg.png";

function ProfessionalLogin() {
  const [page, setPage] = useState("login");
  const [fontColor, setFontColor] = useState("#fff");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [timer, setTimer] = useState(80);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // New states for verification
  const [verificationMethod, setVerificationMethod] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");

  // Form states
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    security_question: "",
    security_answer: "",
  });
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPasswordData, setNewPasswordData] = useState({
    password: "",
    confirmPassword: "",
  });

  const bgImages = [
    "https://img.freepik.com/free-vector/geometric-blue-background-desktop-wallpaper-vector_53876-135927.jpg",
    "https://i.pinimg.com/736x/eb/6d/37/eb6d37946cfaac928a840f74f147d97a.jpg",
    "https://img.lovepik.com/bg/20240112/Dazzling-Purple-Geometric-Shapes-Amidst-Enigmatic-Dark-Red-Tunnel-Background_2758801_wh1200.jpg",
    Loginbg,
    "https://t4.ftcdn.net/jpg/04/60/71/01/360_F_460710131_YkD6NsivdyYsHupNvO3Y8MPEwxTAhORh.jpg",
    "https://static.vecteezy.com/system/resources/thumbnails/037/999/247/small_2x/ai-generated-cybersecurity-concept-background-image-generative-ai-photo.jpg",
    "https://wallpapercave.com/wp/wp5102649.jpg",
    "https://png.pngtree.com/thumb_back/fh260/background/20230718/pngtree-contemporary-authentic-3d-renderings-of-web-login-page-templates-image_3904126.jpg",
  ];

  const handleSlideChange = (swiper) => {
    setFontColor(swiper.activeIndex % 2 === 0 ? "#fff" : "#000");
  };

  // OTP timer
  useEffect(() => {
    let countdown;
    if (page === "otp" && timer > 0) {
      countdown = setTimeout(() => setTimer((t) => t - 1), 1000);
    } else if (page === "otp" && timer === 0) {
      setShowNewPassword(true);
    }
    return () => clearTimeout(countdown);
  }, [page, timer]);

  const handleOtpChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      if (value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  // API Calls
  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...loginData, role: "professional" }),
      });
      const data = await res.json();
      alert(data.message);
    } catch {
      alert("Login failed");
    }
  };

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...registerData, role: "professional" }),
      });
      const data = await res.json();
      alert(data.message);
      if (res.ok) {
        setRegisterData({ name: "", email: "", password: "", security_question: "", security_answer: "" });
        setPage("login");
      }
    } catch {
      alert("Registration failed");
    }
  };

  const sendOtp = async () => {
    if (!forgotEmail) {
      alert("Please enter your email");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, role: "professional" }),
      });
      const data = await res.json();
      alert(data.message);
      if (res.ok) {
        setPage("otp");
        setTimer(80);
        setShowNewPassword(false);
      }
    } catch {
      alert("Failed to send OTP");
    }
  };

  const verifySecurityAnswer = async () => {
    if (!securityQuestion || !securityAnswer) {
      alert("Please select a question and provide an answer");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/verify-security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: forgotEmail,
          question: securityQuestion,
          answer: securityAnswer,
          role: "professional",
        }),
      });
      const data = await res.json();
      alert(data.message);
      if (res.ok) {
        setShowNewPassword(true);
        setPage("security-reset");
      }
    } catch {
      alert("Security question verification failed");
    }
  };

  const handleResetPassword = async () => {
    if (newPasswordData.password !== newPasswordData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: forgotEmail,
          otp: verificationMethod === "otp" ? otp.join("") : null,
          password: newPasswordData.password,
          role: "professional",
        }),
      });
      const data = await res.json();
      alert(data.message);
      if (res.ok) {
        setPage("login");
        setShowNewPassword(false);
        setOtp(Array(6).fill(""));
        setNewPasswordData({ password: "", confirmPassword: "" });
      }
    } catch {
      alert("Failed to reset password");
    }
  };

  return (
    <div className="auth-container">
      {/* Background Swiper */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 5000 }}
        effect="fade"
        loop
        className="bg-swiper"
        onSlideChange={handleSlideChange}
      >
        {bgImages.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`bg-${index}`} className="bg-img" />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Form Box */}
      <div className="glass-box" style={{ color: fontColor }}>
        {/* Login */}
        {page === "login" && (
          <>
            <h2>Professional Login</h2>
            <div className="input-group">
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
              />
            </div>
            <div className="options">
              <label className="remember-label">
                <input type="checkbox" /> Remember me
              </label>
              <button
                className="remember-btn"
                onClick={() => setPage("forgot")}
              >
                Forgot Password?
              </button>
            </div>
            <button className="login-btn" onClick={handleLogin}>
              Submit
            </button>
            <p>
              Don’t have an account?{" "}
              <button className="link-btn" onClick={() => setPage("register")}>
                Register
              </button>
            </p>
          </>
        )}

        {/* Register */}
        {page === "register" && (
          <>
            <h2>Register</h2>
            <div className="input-group">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Full Name"
                value={registerData.name}
                onChange={(e) =>
                  setRegisterData({ ...registerData, name: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <select
                value={registerData.security_question}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    security_question: e.target.value,
                  })
                }
              >
                <option value="">Select Security Question</option>
                <option value="What is your first pet's name?">What is your first pet's name?</option>
                <option value="What is your primary school name?">What is your primary school name?</option>
                <option value="In which city were you born?">In which city were you born?</option>
              </select>
            </div>
            <div className="input-group">
              <input
                type="text"
                placeholder="Security Answer"
                value={registerData.security_answer}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    security_answer: e.target.value,
                  })
                }
              />
            </div>
            <button className="login-btn" onClick={handleRegister}>
              Create Account
            </button>
            <p>
              Already have an account?{" "}
              <button className="link-btn" onClick={() => setPage("login")}>
                Login
              </button>
            </p>
          </>
        )}

        {/* Forgot Password */}
        {page === "forgot" && (
          <>
            <h2>Forgot Password</h2>
            <select
              value={verificationMethod}
              onChange={(e) => setVerificationMethod(e.target.value)}
              className="login-btn"
            >
              <option value="">Select Security Type </option>
              <option value="otp">Send OTP</option>
              <option value="security">Answer Security Question</option>
            </select>

            {/* If OTP chosen → Show Email */}
            {verificationMethod === "otp" && (
              <>
                <div className="input-group">
                  <FaEnvelope className="icon" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                  />
                </div>
                <button className="login-btn" onClick={sendOtp}>
                  Send OTP
                </button>
              </>
            )}

            {/* If Security Question chosen */}
            {verificationMethod === "security" && (
              <>
                <div className="input-group">
                  <FaEnvelope className="icon" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <select
                    value={securityQuestion}
                    onChange={(e) => setSecurityQuestion(e.target.value)}
                  >
                    <option value="">Select Security Question</option>
                    <option value="What is your first pet's name?">What is your first pet's name?</option>
                    <option value="What is your primary school name?">What is your primary school name?</option>
                    <option value="In which city were you born?">In which city were you born?</option>
                  </select>
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Your Answer"
                    value={securityAnswer}
                    onChange={(e) => setSecurityAnswer(e.target.value)}
                  />
                </div>
                <button className="login-btn" onClick={verifySecurityAnswer}>
                  Verify Answer
                </button>
              </>
            )}
          </>
        )}

        {/* OTP */}
        {page === "otp" && !showNewPassword && (
          <>
            <h2>Enter OTP</h2>
            <div className="otp-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                />
              ))}
            </div>
            <p className="timer">Verifying in {timer}s...</p>
            {timer <= 0 && (
              <button
                className="login-btn"
                onClick={() => setShowNewPassword(true)}
              >
                Continue
              </button>
            )}
          </>
        )}

        {/* Reset Password */}
        {showNewPassword && (
          <>
            <h2>Reset Password</h2>
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="New Password"
                value={newPasswordData.password}
                onChange={(e) =>
                  setNewPasswordData({
                    ...newPasswordData,
                    password: e.target.value,
                  })
                }
              />
            </div>
            <div className="input-group">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Verify New Password"
                value={newPasswordData.confirmPassword}
                onChange={(e) =>
                  setNewPasswordData({
                    ...newPasswordData,
                    confirmPassword: e.target.value,
                  })
                }
              />
            </div>
            <button className="login-btn" onClick={handleResetPassword}>
              Update Password
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ProfessionalLogin;