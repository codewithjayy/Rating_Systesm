import { useEffect, useState } from "react";

import { getStores } from "../../services/storeService";
import { submitRating } from "../../services/ratingService";

import Navbar from "../../components/Navbar";

const StoreList = () => {

    const fetchStores = async () => {
    try {
      const data = await getStores(search);
      setStores(data);
    } catch (error) {
      console.log(error);
    }
  };
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    fetchStores();
  }, []);



  const handleRating = async (storeId) => {
    try {
      await submitRating({
        storeId,
        rating: ratings[storeId],
      });

      alert("Rating Saved");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1400px",
          width: "95%",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px",
            fontSize: "48px",
            color: "#1f2937",
          }}
        >
          Stores
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "40px",
          }}
        >
          <input
            type="text"
            placeholder="Search Store"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              width: "500px",
              padding: "7px",
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              fontSize: "15px",
              outline: "none",
            }}
          />

          <button
            onClick={fetchStores}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "7px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Search
          </button>
        </div>

        {stores.length === 0 ? (
          <h3
            style={{
              textAlign: "center",
            }}
          >
            No Stores Found
          </h3>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2, minmax(450px, 1fr))",
              gap: "30px",
            }}
          >
            {stores.map((store) => (
              <div
                key={store.id}
                style={{
                  background: "#ffffff",
                  borderRadius: "14px",
                  padding: "20px",
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    textAlign: "center",
                    fontSize: "24px",
                    marginBottom: "10px",
                    color: "#1f2937",
                  }}
                >
                  {store.name}
                </h2>

                <p
                  style={{
                    textAlign: "center",
                    color: "#6b7280",
                    marginBottom: "25px",
                    fontSize: "16px",
                  }}
                >
                  {store.address}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <input
                    type="number"
                    min="1"
                    max="5"
                    placeholder="Rate 1-5"
                    onChange={(e) =>
                      setRatings({
                        ...ratings,
                        [store.id]:
                          Number(
                            e.target.value
                          ),
                      })
                    }
                    style={{
                      width: "60%",
                      padding: "7px",
                      border:
                        "1px solid #d1d5db",
                      borderRadius: "8px",
                      outline: "none",
                    }}
                  />

                  <button
                    onClick={() =>
                      handleRating(
                        store.id
                      )
                    }
                    style={{
                      background: "#16a34a",
                      color: "#fff",
                      border: "none",
                      padding: "7px 14px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                  >
                    Submit Rating
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default StoreList;