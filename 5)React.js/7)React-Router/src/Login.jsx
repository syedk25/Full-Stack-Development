import { useNavigate, useParams } from 'react-router-dom'

function Login({ isAuthenticated, onLogin }) {

  let { user } = useParams();
  let navigate = useNavigate(); // hook to navigate programmatically

  function handleLogin() {
    onLogin();
    navigate("/", { replace: true });
  }

  return (
    <div className="bg-gray-400 p-4 rounded-xl   flex flex-col gap-4">
      <h1 className="bg-gray-600 rounded-md px-3">
        {isAuthenticated ? "Login Successful!" : "Please Login"}
      </h1>
      <h2> User Name: {user}</h2>
      {!isAuthenticated && (
        <button
          type="button"
          onClick={handleLogin}
          className="bg-green-500 rounded-full"
        >
          Login
        </button>
      )}
      <button onClick={() => navigate("/")} className='bg-green-500 rounded-full'>go home</button>
      <button onClick={() => navigate("/product")} className='bg-red-500 rounded-full'>go to products</button>
    </div>
  );
}
 
  
export default Login
