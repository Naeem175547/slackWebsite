import { useMutation } from '@apollo/client/react';
import { useEffect } from 'react';

import { GET_OR_CREATE_DIRECT_CHANNEL } from '@/graphqlApi/channel/mutation';

export function useGetOrCreateDirectChannel(workspaceId, memberId) {
    const [mutate, { data, loading, error }] = useMutation(GET_OR_CREATE_DIRECT_CHANNEL);

    useEffect(() => {
        if (!workspaceId || !memberId) return;
        mutate({
            variables: {
                workspaceId: Number(workspaceId),
                memberId: Number(memberId),
            },
        }).catch(() => {});
    }, [workspaceId, memberId, mutate]);

    return {
        channel: data?.getOrCreateDirectChannel?.data,
        isFetching: loading || (!data && !error),
        isError: !!error,
        error,
    };
}
