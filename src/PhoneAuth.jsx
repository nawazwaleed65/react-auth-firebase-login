// PhoneAuth.jsx
import { useState } from "react";
import { setUpRecaptcha } from "./firebase";

function PhoneAuth() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const sendOtp = async (e) => {
    e.preventDefault();
    if (!phone) return alert("Enter valid phone number!");

    setLoading(true);
    try {
      const confirmation = await setUpRecaptcha("+92" + phone); // 🇵🇰 example prefix
      setConfirmationResult(confirmation);
      alert("OTP sent successfully!");
    } catch (error) {
      console.error("❌ Phone verification failed:", error);
      alert("❌ " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return alert("Enter OTP!");
    try {
      await confirmationResult.confirm(otp);
      alert("✅ Phone verified successfully!");
    } catch (error) {
      alert("❌ Invalid OTP: " + error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Phone Number Login
        </h2>

        {!confirmationResult ? (
          <form onSubmit={sendOtp} className="space-y-4">
            <input
              type="tel"
              placeholder="Enter phone number (e.g. 3001234567)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <div id="recaptcha-container"></div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white p-2 rounded-lg transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-4">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
            >
              Verify OTP
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default PhoneAuth;
