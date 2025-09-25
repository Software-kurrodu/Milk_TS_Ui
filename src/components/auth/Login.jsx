import React, { useRef, useEffect, useState } from 'react';
import { SubmitButton } from "../buttons/SubmitButton";
import { GetOtp } from "../api/GetOtp";

export default function Login(props) {
    const [mobile, setMobile] = useState('');
    const [eMail, setEmail] = useState('');
    const [error, setError] = useState('');
    const [byMobile, setByMobile] = useState(true)
    const [otpStatus,setotpStatus]=useState(false)
    const [otpVerified, setOtpVerified] = useState(false)
   
    const handleMobileChange = (e) => {
        const value = e.target.value;

        // Remove anything that's not 0-9
        const numericValue = value.replace(/[^0-9]/g, '');

        setMobile(numericValue);
    };
  
    const handleEmailChange = (e) => {
        const value = e.target.value;

        // Remove anything that's not 0-9
        const mail = value.replace(/[^0-9]/g, '');

        setEmail(mail);
    };

 const handleOtpStatus=(e)=>{
    setotpStatus(GetOtp())
  }

    return (
        <div className="w-full h-full grid place-items-center">

            <div className=" max-w-md p-4 bg-white min-h-[200px] border border-gray-300  rounded-lg shadow-lg sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
               {
                otpStatus?
                <Otpvefication  />
                :
                 <AuthUser
                    byMobile={byMobile}
                    setByMobile={setByMobile}
                    mobile={mobile}
                    eMail={eMail}
                    handleOtpStatus={handleOtpStatus}
                    handleEmailChange={handleEmailChange}
                    handleMobileChange={handleMobileChange}
                />
               }
            </div>

        </div>
    )
}

function AuthUser({ byMobile, setByMobile, mobile, eMail,handleOtpStatus, handleEmailChange, handleMobileChange }) {
    return (
        <form className="space-y-4 w-full">
            <h5 className="text-xl font-medium text-center text-gray-900 dark:text-white capitalize pb-4">Sign in</h5>
            {
                byMobile ?
                    <>
                        <div>
                            <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter Mobile Number</label>
                            <input type="tel"
                                value={mobile}

                                onChange={handleMobileChange}
                                pattern="[0-9]{10}"
                                name="phone"
                                id="phone"
                                maxLength={10}
                                minLength={10}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:bg-gray-50 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                                placeholder="0000000000"
                                required />
                        </div>
                        <div title="Login using E-mail" onClick={() => setByMobile(false)} className="ms-auto text-sm hover:text-blue-700 underline flex justify-end  cursor-pointer hover:underline dark:text-blue-500" >Login By Email!</div>

                    </>
                    :
                    <>
                        <div>
                            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter E-mail Number</label>
                            <input type="email"
                                value={eMail}

                                onChange={handleEmailChange}
                                pattern="[a-z][0-9][.][@]"
                                name="email"
                                id="email"
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:bg-gray-50 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                                placeholder="abc@gmail.com"
                                required />
                        </div>
                        <div title="Login using mobile number " onClick={() => setByMobile(true)} className="ms-auto text-sm hover:text-blue-700 underline flex justify-end cursor-pointer hover:underline dark:text-blue-500" >Login By Mobile!</div>

                    </>
            }
            <SubmitButton buttonName={"Get OTP"} handlefunction={handleOtpStatus} />
            <div className="text-sm font-medium text-gray-500 dark:text-gray-300">
                Don't have account? <span title="Please click to know your nearest Depots" className="hover:text-blue-700 underline dark:text-blue-500 cursor-pointer">Please contact nearest Depot</span>
            </div>
        </form>
    )
}

function Otpvefication() {
     const inputRefs = useRef([]);
  const [otp, setOtp] = useState(['', '', '', '']);

  // Move to next input when typing
  const handleInputChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Backspace: go to previous input
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputRefs.current[index - 1].focus();
    }
  };

  // Select all text on focus
  const handleFocus = (index) => {
    inputRefs.current[index].select();
  };

  // Handle paste of full OTP (e.g., "1234")
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text');
    if (!/^\d{4}$/.test(pasteData)) return;

    const newOtp = pasteData.split('');
    setOtp(newOtp);

    inputRefs.current[3].focus(); // Move to last input
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalOtp = otp.join('');
    if (finalOtp.length === 4) {
      alert(`OTP Submitted: ${finalOtp}`);
      // 🔐 Send to backend here...
    } else {
      alert('Please enter a 4-digit OTP');
    }
  };

  return (
  <div className="max-w-md w-full mx-auto text-center bg-white px-4 sm:px-8 py-10 rounded-xl shadow-md sm:shadow-lg md:shadow-xl">
  <header className="mb-8">
    <h1 className="text-2xl sm:text-3xl font-bold mb-2">Mobile Phone Verification</h1>
    <p className="text-sm sm:text-base text-slate-500">
      Enter the 4-digit verification code that was sent to your phone number.
    </p>
  </header>

  <form onSubmit={handleSubmit}>
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {otp.map((digit, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          ref={(el) => (inputRefs.current[index] = el)}
          onChange={(e) => handleInputChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onFocus={() => handleFocus(index)}
          onPaste={handlePaste}
          className="w-12 h-12 sm:w-14 sm:h-14 text-center text-xl sm:text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-3 sm:p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
      ))}
    </div>

    <div className="max-w-[260px] mx-auto mt-6">
      <button
        type="submit"
        className="w-full inline-flex justify-center whitespace-nowrap rounded-lg bg-indigo-500 px-4 py-2.5 text-sm sm:text-base font-medium text-white shadow hover:bg-indigo-600 focus:outline-none focus:ring focus:ring-indigo-300 transition duration-150"
      >
        Verify Account
      </button>
    </div>
  </form>

  <div className="text-sm text-slate-500 mt-6">
    Didn't receive code?{' '}
    <button
      className="font-medium text-indigo-500 hover:text-indigo-600 underline"
      onClick={() => alert('Resend OTP')}
    >
      Resend
    </button>
  </div>
</div>

  )
}

function ViewUserInfo({ setOtpVerified, user }) {
    return (
        <div className="w-full max-w-md p-4 bg-white border border-gray-300  rounded-lg shadow-lg sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
            <div>
                <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white ">Mobile Number</label>
                <input type="text"
                    readOnly
                    name="phone"
                    id="phone"
                    className="bg-gray-50 border  text-gray-900 text-sm rounded-lg  block w-full p-2.5 dark:bg-gray-600 outline-none dark:text-white"

                />
            </div>
            <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white ">Name</label>
                <input type="text"
                    readOnly
                    name="name"
                    id="name"
                    className="bg-gray-50 border  text-gray-900 text-sm rounded-lg  block w-full p-2.5 dark:bg-gray-600 outline-none dark:text-white"

                />
            </div>

            <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white ">Bill Number</label>
                <input type="text"
                    readOnly
                    name="name"
                    id="name"
                    className="bg-gray-50 border  text-gray-900 text-sm rounded-lg  block w-full p-2.5 dark:bg-gray-600 outline-none dark:text-white"

                />
            </div>
            <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white ">Depot Name</label>
                <input type="text"
                    readOnly
                    name="name"
                    id="name"
                    className="bg-gray-50 border  text-gray-900 text-sm rounded-lg  block w-full p-2.5 dark:bg-gray-600 outline-none dark:text-white"

                />
            </div>
            <button type="submit" onClick={() => setOtpVerified(false)} className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login to your account</button>

        </div>
    )
}