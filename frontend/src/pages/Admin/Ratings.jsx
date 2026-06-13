import { useEffect, useState } from "react";

import { getRatings } from "../../services/adminService";

import Navbar from "../../components/Navbar";
import Loading from "../../components/Loading";

const Ratings = () => {

     const fetchRatings = async () => {
    try {
      const data = await getRatings();

      setRatings(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const [ratings, setRatings] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRatings();
  }, []);

 

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h1 className="mb-4">Ratings</h1>

        {ratings.length === 0 ? (
          <h3>No Ratings Found</h3>
        ) : (
          <table className="table table-striped table-bordered">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Store</th>
                <th>Rating</th>
              </tr>
            </thead>

            <tbody>
              {ratings.map((item) => (
                <tr key={item.id}>
                  <td>{item.User?.name}</td>

                  <td>{item.User?.email}</td>

                  <td>{item.Store?.name}</td>

                  <td>{item.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default Ratings;
