import { Link,useNavigate } from 'react-router-dom';
import './LoginCard.css';
import axios from 'axios';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css'; 

const LoginCard = () => {
    const navigate = useNavigate();
    const [email,    setEmail]    = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) =>{
        e.preventDefault();
        try{
            const res = await axios.post('http://localhost:5000/api/login', {
                email,
                password
            })
            if (res.status === 200) {
                console.log("Login successful:", res.data);
                // alert("Login successful!");
                toast.success("🎉 Login successful!", {
                    position: "top-center",
                    autoClose: 2000,
                });
                localStorage.setItem('token', res.data.token);
                setTimeout(() => navigate('/'), 2000); // delay navigation until toast disappears
            }
        }
        catch (error) {
            // if (error.response) {
            //   alert(error.response.data.message || "Login failed.");
            // } else {
            //   alert("An error occurred. Please try again.");
            // }
            const errorMsg = error.response?.data?.message || "Login failed.";
            toast.error(errorMsg, {
                position: "top-center",
                autoClose: 3000,
            });
        }
    }
    return ( 
        <>
        <div className="login__card__container">
            <div className="login__card">
                <div className="login__header">
                    <h1>Login</h1>
                </div>
                <div className="login__inputs">
                    <div className="email__input__container input__container">
                        <label className="email__label input__label" >Email</label>
                        <input type="email" className="email__input login__input" placeholder='example@gmail.com' 
                        value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="password__input__container input__container">
                        <label className="password__label input__label" >Password</label>
                        <input type="password" className="password__input login__input" placeholder='**********'
                        value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <div className="login__button__container">
                        <button className="login__button" onClick={handleLogin}>LOGIN</button>
                    </div>
                </div>
                <div className="login__other__actions">
                    <div className="login__forgot__password">Forgot password?</div>
                    <div className="login__new__account">Don't have account? <Link to="/account/register">Create account</Link> </div>
                </div>
            </div>
        </div>
        <ToastContainer />
        </>
     );
}
 
export default LoginCard;