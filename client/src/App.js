import "./App.css";
import { gql, useQuery } from "@apollo/client";

const QUERY = gql`
  query Execution {
    getTodos {
      title
      completed
      user {
        name
      }
    }
  }
`;

function App() {
  const { data, loading, error } = useQuery(QUERY);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="App">
      {data.getTodos.map((todo, index) => (
        <div key={index}>
          <h4>{todo.title}</h4>
          <p>{todo.completed ? "Completed" : "Pending"}</p>
          <p>User: {todo.user?.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
