export const getRepositoriesQuery = /* GraphQL */ `
  query getRepositories {
    viewer {
      repositories(first: 100, privacy: PUBLIC, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          name
          description
          url
        }
      }
    }
  }
`;
