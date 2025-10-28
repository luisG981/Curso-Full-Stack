// backend/src/graphql/typeDefs.js
export const typeDefs = /* GraphQL */ `#graphql
  type Product {
    id: ID!
    name: String!
    price: Float!
  }

  type Query {
    products: [Product!]!
  }

  type Mutation {
    addProduct(name: String!, price: Float!): Product!
  }
`;
