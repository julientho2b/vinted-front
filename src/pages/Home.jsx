import { Link } from "react-router-dom";
import Hero from "../components/Hero/Hero";
import { useState, useEffect } from "react";
import axios from "axios";

const Home = ({ title, priceMin, priceMax }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      let filters = "?limit=10";
      if (title) {
        filters += `&title=${title}`;
      }
      if (priceMin) {
        if (filters) {
          filters += `&priceMin=${priceMin}`;
        } else {
          filters += `?priceMin=${priceMin}`;
        }
      }
      if (priceMax) {
        if (filters) {
          filters += `&priceMax=${priceMax}`;
        } else {
          filters += `?priceMax=${priceMax}`;
        }
      }
      try {
        const response = await axios.get(
          `https://site--backend-vinted--k9z7l7lvnzcp.code.run/offers${filters}&page=${page}`,
        );
        // console.log(response.data);
        setData(response.data);
      } catch (error) {
        console.error(error.message);
      } finally {
        setIsLoading(false); // une seule fois, dans tous les cas
      }
    };

    fetchData();
  }, [title, priceMax, priceMin, page]);

  const pagination = (count) => {
    const tab = [];
    const numberOfPages = Math.ceil(count / 10);
    for (let i = 1; i <= numberOfPages; i++) {
      // console.log(i); // les numéros de pages devraient s'afficher
      tab.push(i);
    }
    return tab;
  };

  return isLoading ? (
    <p>Chargement...</p>
  ) : (
    <main>
      <Hero />
      <section className="container">
        {data.offers.map((element) => {
          return (
            <div className="display-offer" key={element._id}>
              <div className="avatar-owner">
                {element.owner.account.avatar?.secure_url ? (
                  <img
                    src={element.owner.account.avatar.secure_url}
                    alt="avatar"
                    className="avatar-img"
                  />
                ) : (
                  <p className="empty-avatar">aaaa</p>
                )}

                <p>{element.owner.account.username}</p>
              </div>
              {Array.isArray(element.product_pictures) &&
                element.product_pictures[0] && (
                  <Link
                    key={element.product_pictures[0].public_id}
                    to={`/offer/${element._id}`}
                  >
                    <img
                      src={element.product_pictures[0].url}
                      alt="offer"
                      className="offer-img"
                    />
                  </Link>
                )}

              <p>{element.product_price} €</p>
              <div className="product-display">
                {element.product_details.map((size, index) => {
                  return (
                    <div key={index}>
                      <p>{size.TAILLE && size.TAILLE}</p>
                      <p>{size.MARQUE && size.MARQUE}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className="pagination-container">
          <div className="pagination">
            <button
              disabled={page <= 1}
              onClick={() => {
                setPage((prev) => prev - 1);
              }}
            >
              {"<"}
            </button>
            {pagination(data.count).map((pageNumber, index) => {
              console.log(pageNumber);
              return (
                <button
                  key={index}
                  className={pageNumber === page ? "red-button" : "blue-button"}
                  onClick={() => {
                    setPage(pageNumber);
                  }}
                >
                  {pageNumber}
                </button>
              );
            })}
            <button
              disabled={page >= Math.ceil(data.count / 10)}
              onClick={() => {
                setPage((prev) => prev + 1);
              }}
            >
              {">"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
