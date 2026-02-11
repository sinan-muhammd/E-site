
const LoginPage = () => {
  return (
   
      <form className="bg-white p-8 rounded-lg shadow-md w-80">

        <input
         
          placeholder="Enter Email"
          className="w-full p-2 border rounded mb-4"
        />

 
        <input
          
          placeholder="Enter Password"
          className="w-full p-2 border rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Login
        </button>

      </form>
  );
};

export default LoginPage;
