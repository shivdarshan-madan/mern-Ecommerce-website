import './ItemCard.css';
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartItemsContext } from "../../../Context/CartItemsContext";
import { IconButton } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { WishItemsContext } from '../../../Context/WishItemsContext';

const ItemCard = (props) => {
    const [isHovered, setIsHovered] = useState(false)
    const  cartItemsContext  = useContext(CartItemsContext)
    const wishItemsContext = useContext(WishItemsContext)
    const [isInWishlist, setIsInWishlist] = useState(false); // Or get from global store

    const handleAddToWishList = () => {
        const isAlreadyInWishlist = wishItemsContext.items.some(
            (item) => item._id === props.item._id // or `item.id` based on your schema
        );
        if (isAlreadyInWishlist) {
            wishItemsContext.removeItem(props.item);
            setIsInWishlist(false);
        } else {
            wishItemsContext.addItem(props.item);
            setIsInWishlist(true);
        }
    }

    const handleAddToCart = () => {
        cartItemsContext.addItem(props.item, 1)
    }
    if (!props.item || !props.item.image?.length) return null;
    return ( 
        <div className="product__card__card">
            <div className="product__card">
                <div className="product__image" 
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                > 
                        {/* {isHovered? <img src={`https://shema-backend.vercel.app/public/${props.item.category}/${props.item.image[1].filename}`} alt="item" className="product__img"/>: <img src= {`https://shema-backend.vercel.app/public/${props.item.category}/${props.item.image[0].filename}`} alt="item" className="product__img"/> } */
                        props.item?.category && props.item?.image?.length > 0 ? (
                            <img
                                src={`http://localhost:5000/public/${props.item.category}/${props.item.image[isHovered && props.item.image[1] ? 1 : 0]?.filename}`}
                              alt="item"
                              className="product__img"
                            />
                          ) : null}
                </div>
                <div className="product__card__detail">
                    {props.item ? (
                        <div className="product__name">
                            <Link to={`/item/${props.item.category}/${props.item._id}`}>
                            {props.item.name}
                            </Link>
                        </div>
                    ) : null}
                    <div className="product__description">
                    {props.item ? (
                        <span>{props.item.description}</span>
                    ) : null}
                    </div>
                    <div className="product__price">
                    {props.item ? (
                        <span>${props.item.price}</span>
                    ) : null}
                    </div>
                    <div className="product__card__action">
                        <IconButton onClick={handleAddToWishList} sx={ {borderRadius: '20px', width: '40px', height: '40px', /* borderWidth: '3px', borderStyle: 'solid', borderColor: '#FFE26E' */ }  }>
                        {isInWishlist ? (<FavoriteIcon sx={{ width: '22px', height: '22px', color: 'red' }} />) 
                                    : (<FavoriteBorderIcon sx={{ width: '22px', height: '22px', color: 'black' }} />)}
                        </IconButton>
                        <IconButton onClick={handleAddToCart} sx={ {borderRadius: '20px', width: '40px', height: '40px' /*  borderWidth: '3px', borderStyle: 'solid', borderColor: '#FFE26E' */}}>
                            <AddShoppingCartIcon sx={{width: '22px', height: '22px', color: 'black'}}/>
                        </IconButton >
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default ItemCard;