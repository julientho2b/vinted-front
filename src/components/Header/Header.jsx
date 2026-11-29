import { Link } from "react-router-dom";
import Logo from "../../assets/logo.png";
import Cookies from "js-cookie";
import "./header.css";
import { useLocation } from "react-router-dom";

const Header = ({
  login,
  setLogin,
  title,
  setTitle,
  priceMin,
  priceMax,
  setPriceMin,
  setPriceMax,
}) => {
  const location = useLocation();

  return (
    <header>
      <div className="container">
        <Link to="/">
          <img src={Logo} alt="" />
        </Link>
        <div className="input-header">
          <div className="search">
            <input
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
              }}
              placeholder={"Recherche des articles"}
            />
          </div>
          {location.pathname === "/" ? (
            <div className="price-min-max">
              <label htmlFor="priceMin">Prix minimum</label>
              <input
                type="number"
                id="priceMin"
                value={priceMin}
                onChange={(event) => {
                  setPriceMin(event.target.value);
                }}
              />
              <label htmlFor="priceMax">Prix maximum</label>
              <input
                type="number"
                id="priceMax"
                value={priceMax}
                onChange={(event) => {
                  setPriceMax(event.target.value);
                }}
              />
            </div>
          ) : null}
        </div>
        {login ? (
          <button
            className="logout"
            onClick={() => {
              setLogin(false);
              Cookies.remove("token");
            }}
          >
            Se deconnecter
          </button>
        ) : (
          <div className="button-header">
            <Link to="/signup">
              <button className="login">S'inscrire</button>
            </Link>
            <Link to="/login">
              <button className="login">Se connecter</button>
            </Link>
          </div>
        )}
        {login ? (
          <Link to="/publish">
            <button className="sell">Vends tes articles</button>
          </Link>
        ) : (
          <Link to="/login">
            <button className="sell">Vends tes articles</button>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
