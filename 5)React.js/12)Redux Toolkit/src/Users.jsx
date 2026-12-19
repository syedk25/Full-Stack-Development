import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./store/UsersSlice";

function Users() {
  const dispatch = useDispatch();
  // The "users" key comes from the store's reducer configuration.
  const { data: users, status, error } = useSelector((state) => state.users);

  const handleFetchUsers = () => {
    // Dispatching the thunk starts the request and its lifecycle actions.
    dispatch(fetchUsers());
  };

  return (
    <section className="users-section" aria-labelledby="users-heading">
      <div className="users-header">
        <div>
          <h2 id="users-heading">Users from an API</h2>
          <p>Click the button to load users asynchronously.</p>
        </div>
        {/* Disable the button so another request cannot start while loading. */}
        <button
          className="fetch-button"
          type="button"
          onClick={handleFetchUsers}
          disabled={status === "loading"}
        >
          {status === "loading"
            ? "Loading users..."
            : status === "succeeded"
              ? "Reload users"
              : status === "failed"
                ? "Try again"
                : "Fetch users"}
        </button>
      </div>

      {status === "loading" && (
        <p className="request-message" role="status">
          The request is in progress...
        </p>
      )}

      {status === "failed" && (
        <p className="request-error" role="alert">
          Could not load users: {error}
        </p>
      )}

      {users.length > 0 && (
        <ul className="user-list">
          {/* Render one list item per user; the stable id helps React track rows. */}
          {users.map((user) => (
            <li className="user-card" key={user.id}>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span>{user.company.name}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Users;
