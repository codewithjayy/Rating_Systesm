import {
  useEffect,
  useState,
} from "react";

import {
  getOwnerDashboard,
} from "../../services/ownerService";

import Navbar from "../../components/Navbar";
import Loading from "../../components/Loading";

const OwnerDashboard = () => {
  const fetchDashboard =
    async () => {

      try {

        const result =
          await getOwnerDashboard();

        setData(result);

      } catch (error) {

        console.log(error);
      }
    };
  const [data, setData] =
    useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);



if (!data) {
  return <Loading />;
}

return (
  <>
    <Navbar />

    <div className="container mt-4">

      <h1 className="mb-4">
        Owner Dashboard
      </h1>

      <div className="row mb-4">

        <div className="col-md-6">
          <div className="card p-3 shadow-sm">

            <h5>Store</h5>

            <h3>
              {data.store}
            </h3>

          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow-sm">

            <h5>
              Average Rating
            </h5>

            <h3>
              {data.averageRating}
            </h3>

          </div>
        </div>

      </div>

      <h3 className="mb-3">
        Users Who Rated
      </h3>

      <table className="table table-striped table-bordered">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>

          {data.ratings.map(
            (item) => (
              <tr key={item.id}>

                <td>
                  {item.User?.name}
                </td>

                <td>
                  {item.User?.email}
                </td>

                <td>
                  {item.rating}
                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

    </div>
  </>
);
};

export default OwnerDashboard;