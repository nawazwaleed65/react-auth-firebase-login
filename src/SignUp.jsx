import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFirebase } from "./firebase";
import { FaGoogle, FaApple } from "react-icons/fa";

const SignUp = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [newsletter, setNewsletter] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    firebase
      .signUpUser(formData.email, formData.password, formData)
      .then(() => {
        alert("✅ Account created successfully!");
        navigate("/login");
      })
      .catch((error) => {
        console.error("Signup Error:", error.message);
        alert("❌ " + error.message);
      })
      .finally(() => setLoading(false));
  };

  // ✅ Google Sign-In
  const handleGoogle = () => {
    setLoading(true);
    firebase
      .signInWithGoogle()
      .then(() => {
        alert("✅ Signed up with Google!");
        navigate("/login");
      })
      .catch((error) => {
        console.error("Google Signup Error:", error.message);
        alert("❌ " + error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="m-6 flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md border border-gray-100">
        {/* Header */}
        <div className="flex justify-center mb-6">
          <Link
            to="/login"
            className="px-4 py-2 rounded text-gray-700 bg-gray-100 hover:bg-gray-200 font-semibold mr-2"
          >
            Login
          </Link>
          <button className="px-4 py-2 rounded text-white bg-gray-900 font-semibold">
            Sign Up
          </button>
        </div>

        {/* Social Buttons */}
        <div className="space-y-3 mb-6">
          <button
            onClick={handleGoogle}
            className="w-full mb-3 flex items-center justify-center gap-2 border border-gray-300 rounded py-3 font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            <FaGoogle className="text-xl" /> Continue with Google
          </button>

          <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded py-3 font-medium text-gray-700 hover:bg-gray-50 transition">
            <FaApple className="text-xl" /> Continue with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-700"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="updates"
              checked={newsletter}
              onChange={() => setNewsletter(!newsletter)}
              className="mt-1"
            />
            <label htmlFor="updates" className="text-sm text-gray-600">
              Please keep me updated by email with the latest news, research
              findings, reward programs, and event updates.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full mb-3 py-3 rounded font-medium text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-900"
            }`}
          >
            {loading ? "Creating account..." : "Create an account"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-gray-900 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;




// const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     phone: "",
//     email: "",
//     password: "",
//     dobDay: "",
//     dobMonth: "",
//     dobYear: "",
//     gender: "",
//   });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     firebase
//       .signUpUser(formData.email, formData.password, formData)
//       .then(() => {
//         alert(" User registered and saved to Firestore!");
//         navigate("/login");
//       })
//       .catch((error) => {
//         console.error("SignUp Error:", error.message);
//         alert(" " + error.message);
//       })
//       .finally(() => setLoading(false));
//   };

//   return (
//     <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 relative">
//       <div className="absolute inset-0 bg-black opacity-10"></div>

//       <h1 className="text-2xl font-bold mb-6 text-center  relative z-10">
//       SignUp
//         {/* <span className="bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent">
//           Sign
//         </span>
//         <span className="bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent">
//           Up
//         </span> */}
//       </h1>

//       <div className="bg-white p-8 rounded-2xl shadow-2xl shadow-black w-full max-w-md relative z-10">
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="flex gap-4">
//             <input
//               type="text"
//               name="firstName"
//               placeholder="First Name"
//               value={formData.firstName}
//               onChange={handleChange}
//               className="w-1/2 p-2 border rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-2 focus:border-blue-500 transition"
//               required
//             />
//             <input
//               type="text"
//               name="lastName"
//               placeholder="Last Name"
//               value={formData.lastName}
//               onChange={handleChange}
//               className="w-1/2 p-2 border rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-2 focus:border-blue-500 transition"
//               required
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter Email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-500 text-gray-700 font-medium placeholder-gray-400 transition duration-300"
//               required
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-500 text-gray-700 font-medium placeholder-gray-400 transition duration-300"
//               required
//             />
//           </div>

//           <div className="w-full">
//             <PhoneInput
//               country={"us"}
//               value={formData.phone}
//               onChange={(phone) => setFormData({ ...formData, phone })}
//               inputClass="!w-full !p-3 !border !border-gray-300 !rounded-lg !focus:outline-none !focus:ring-4 !focus:ring-blue-400 !focus:border-blue-500 !text-gray-700 !font-medium !placeholder-gray-400 !transition !duration-300"
//               buttonClass="!border !rounded-l-lg !focus:ring-2 !focus:ring-blue-400"
//               containerClass="!w-full"
//               placeholder="Enter Phone No"
//               enableSearch={true}
//               required
//             />
//           </div>

//           <div>
//             <h4 className="block text-gray-700 mb-1">Date of Birth</h4>
//             <div className="flex gap-2">
//               {/* Day */}
//               <input
//                 type="number"
//                 name="dobDay"
//                 placeholder="DD"
//                 min="1"
//                 max="31"
//                 value={formData.dobDay || ""}
//                 onChange={handleChange}
//                 className="w-1/3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//               {/* Month */}
//               <input
//                 type="number"
//                 name="dobMonth"
//                 placeholder="MM"
//                 min="1"
//                 max="12"
//                 value={formData.dobMonth || ""}
//                 onChange={handleChange}
//                 className="w-1/3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//               {/* Year */}
//               <input
//                 type="number"
//                 name="dobYear"
//                 placeholder="YYYY"
//                 min="1900"
//                 max={new Date().getFullYear()}
//                 value={formData.dobYear || ""}
//                 onChange={handleChange}
//                 className="w-1/3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//             </div>
//           </div>

//           {/* Gender */}
//           <div>
//             <h4 className="block text-2xl text-gray-700 mb-1">Gender</h4>
//             <div className="flex gap-4">
//               {["Male", "Female", "Other"].map((g) => (
//                 <div
//                   key={g}
//                   className="flex items-center gap-2 border p-2 rounded-lg cursor-pointer hover:bg-blue-50"
//                 >
//                   <input
//                     type="radio"
//                     name="gender"
//                     value={g}
//                     checked={formData.gender === g}
//                     onChange={handleChange}
//                     className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400"
//                     required
//                   />
//                   <span>{g}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full text-white font-bold py-2 px-3 rounded-lg shadow-md transition duration-300 transform ${
//               loading
//                 ? "bg-gray-400 cursor-not-allowed opacity-70"
//                 : "bg-blue-600 hover:bg-blue-700 hover:scale-105 focus:ring-4 focus:ring-blue-300"
//             }`}
//           >
//             {loading ? "Signing up..." : "Sign Up"}
//           </button>

//           <p className="text-sm text-center text-gray-500 mt-4">
//             Already have an account?{" "}
//             <a
//               href="/login"
//               className="text-blue-600 font-medium hover:underline hover:text-blue-700 transition-colors duration-200"
//             >
//               Login
//             </a>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default SignUp;