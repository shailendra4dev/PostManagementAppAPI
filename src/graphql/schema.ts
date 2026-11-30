export const typeDefs = `#graphql

  # Post object
  type Post {
    id: ID!
    userId: Int!
    title: String!
    body: String!
  }

  # Input object for creating and updating posts
  input PostInput {
    userId: Int!
    title: String!
    body: String!
  }

  # Queries
  type Query {

    # Get all posts
    posts(search: String): [Post!]!

    # Get post by ID
    post(id: ID!): Post

  }

  # Mutations
  type Mutation {

    # Update existing post
    updatePost(
      id: ID!
      input: PostInput!
    ): Post!

    # Delete existing post
    deletePost(id: ID!): Boolean!

  }

`;