import {
  useEffect,
  useState,
} from "react";

import {
  getStores,
} from "../../services/adminService";

import Navbar from "../../components/Navbar";

const Stores = () => {


      const fetchStores =
    async () => {

      try {

        const data =
          await getStores();

        setStores(data);

      } catch (error) {

        console.log(error);
      }
    };

  const [stores,
    setStores] =
    useState([]);

  useEffect(() => {
    fetchStores();
  }, []);


  return (
  <>
    <Navbar />

<div className="container mt-4">
      <h1>
        Stores
      </h1>

<table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Average Rating</th>
          </tr>
        </thead>

        <tbody>

          {stores.map(
            (store) => (
              <tr key={store.id}>

                <td>{store.id}</td>

                <td>{store.name}</td>

                <td>{store.email}</td>

                <td>{store.address}</td>

                <td>
                  {store.averageRating}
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

export default Stores;