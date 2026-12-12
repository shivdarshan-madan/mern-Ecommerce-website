import { Link ,useNavigate} from 'react-router-dom';
// import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from 'axios';
import './RegisterCard.css';

const RegisterCard = () => {
    const navigate = useNavigate();
    const [accountCreated, setAccountCreated] = useState(false);
    const [displayMessage, setDisplayMessage] = useState(false);
    const [message, setMessage] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName,  setLastName]  = useState("");
    const [email,     setEmail]     = useState("");
    const [password,  setPassword]  = useState("");

    const handleCreateAccount = async  () => {
        // TODO: Perform actual account creation logic here
        try {
            const res = await axios.post('http://localhost:5000/api/register/save', {
                firstName,
                lastName,
                email,
                password
            })
              
            if (res.status === 201) {
                setAccountCreated(true);
                setTimeout(() => navigate("/account/login"), 2000);
            }
            else{
                alert("Unexpected response from server.");
            }
        } catch (error) {
            if (error.response) {
                // Server responded with error
                console.error("Registration failed:", error.response.data);
                alert(error.response.data.message || "Registration failed.");
              } else if (error.request) {
                console.error("No response received:", error.request);
                alert("No response from server.");
              } else {
                console.error("Axios setup error:", error.message);
                alert("Request setup error: " + error.message);
              }
        }
    };

    return ( 
        <div className="register__card__container">
            <div className="register__card">
                <div className="register__header">
                    <h1>Create Account</h1>
                </div>
                <div className="register__inputs">
                <div className="fname__input__container reg__input__container">
                        <label className="fname__label input__label">First name</label>
                        <input type="text" className="fname__input register__input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </div>
                    <div className="lname__input__container reg__input__container">
                        <label className="lname__label input__label">Last name</label>
                        <input type="text" className="lname__input register__input" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
                    </div>
                    <div className="email__input__container reg__input__container">
                        <label className="email__label input__label">Email</label>
                        <input type="email" className="email__input register__input" placeholder='example@gmail.com' value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <div className="password__input__container reg__input__container">
                        <label className="password__label input__label">Password</label>
                        <input type="password" className="password__input register__input" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <div className="register__button__container">
                        <button className="register__button" onClick={handleCreateAccount}>Create Account</button>
                    </div>
                    {accountCreated && (<p className="account__created_redirecting">
                              ✅ Account created! Redirecting to login...{message}
                            </p> )}
                </div>
                <div className="register__other__actions">
                    <div className="register__login__account">Already have account? <Link to="/account/login">Login</Link></div>
                </div>
            </div>
        </div>
     );
}
 
export default RegisterCard;