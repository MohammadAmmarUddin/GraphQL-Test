const express = require("express");
const { ApolloServer } = require("@apollo/server");
const cors = require("cors");
const axios = require("axios"); // ✅ fixed

const { expressMiddleware } = require("@apollo/server/express4");

async function startServer() {
  const app = express();

  // ✅ Middlewares
  app.use(cors());
  app.use(express.json());

  // ✅ Apollo Server
  const server = new ApolloServer({
    // step1: define the type
    typeDefs: `
      type Todo {
        id: ID!
        title: String!
        completed: Boolean!
        user: User
      }
      type User{
        id: ID!
        name: String!
        email:String!
        phone: String!
        completed: Boolean!
        }
  
      type Query {
        getTodos: [Todo]
        getAllUsers:[User]
        getUser(id:ID!): User
      }
    `,

    // step 2:  create resolvers = it execute query
    resolvers: {
      Todo: {
        user: async (Todo) =>
          (
            await axios.get(
              `https://jsonplaceholder.typicode.com/users/${Todo.userId}`
            )
          ).data,
      },
      Query: {
        getTodos: async () => {
          const response = await axios.get(
            "https://jsonplaceholder.typicode.com/todos"
          );
          return response.data;
        },
        getAllUsers: async () => {
          const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
          );
          return response.data;
        },
        getUser: async (parent, { id }) => {
          const response = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${id}`
          );
          return response.data;
        },
      },
    },
  });
  // if you provide to graphql = it is mutation
  // if you get from graphql = it is called query
  await server.start();

  // ✅ GraphQL endpoint
  app.use("/graphql", expressMiddleware(server));

  // ✅ Start server
  app.listen(8000, () => {
    console.log("🚀 GraphQL server running at http://localhost:8000/graphql");
  });
}

startServer();
