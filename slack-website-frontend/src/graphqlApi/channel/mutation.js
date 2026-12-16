import { gql } from '@apollo/client';

export const GET_OR_CREATE_DIRECT_CHANNEL = gql`
  mutation GetOrCreateDirectChannel($workspaceId: Int!, $memberId: Int!) {
    getOrCreateDirectChannel(workspaceId: $workspaceId, memberId: $memberId) {
      success
      message
      data {
        id
        name
        isDirect
      }
    }
  }
`;
