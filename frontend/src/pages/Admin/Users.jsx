import {
  useEffect,
  useState,
} from "react";

import {
  getUsers,
} from "../../services/adminService";

import Navbar from "../../components/Navbar";

const Users = () => {

  const [users,
    setUsers] =
    useState([]);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers =
  async () => {

    try {

      const data =
        await getUsers();

      setUsers(data);

    } catch (error) {

      console.log(error);
    }
  };

 return (
  <>
    <Navbar />

<div className="container mt-4">
      <h1>
        Users
      </h1>

      <table className="table table-striped table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>

          {users.map(
            (user) => (
              <tr
                key={user.id}
              >
                <td>
                  {user.id}
                </td>

                <td>
                  {user.name}
                </td>

                <td>
                  {user.email}
                </td>

                <td>
                  {user.role}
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

export default Users;