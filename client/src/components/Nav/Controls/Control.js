import './Control.css'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Badge from '@mui/material/Badge';
import { Link ,useNavigate} from 'react-router-dom';
import Cart from '../../Card/Cart/Cart';
import { useContext } from 'react';
import { WishItemsContext } from '../../../Context/WishItemsContext';
import { isTokenValid } from '../../../utils/auth';

const Control = () => {
    const navigate = useNavigate();
    const wishItems = useContext(WishItemsContext)
    const handleAccountClick = () => {
        const token = localStorage.getItem('token');
        const isLoggedIn = isTokenValid(token);
        if (isLoggedIn) {
          navigate('/account/manage'); // go to account page if logged in
        } else {
          navigate('/account/login'); // go to login page if not logged in
        }
      };

    return ( 
        <div className="control__bar__container">
            <div className="controls__container">
                <div className="control" onClick={handleAccountClick} style={{ cursor: 'pointer' }}>
                    <PersonOutlineIcon color="black" size="large" sx={{ width: '35px'}}/>
                </div>
                <div className="control">
                    <Link to="/wishlist">
                        <Badge badgeContent={wishItems.items.length} color="error">
                            <FavoriteBorderIcon color="black" sx={{ width: '35px'}}/>
                        </Badge>
                    </Link>
                </div>
                <div className="control">
                    <Cart />
                </div>
                
            </div>
        </div>
     );
}
 
export default Control;