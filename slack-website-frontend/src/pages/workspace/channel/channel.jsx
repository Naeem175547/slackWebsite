import { Loader2Icon, TriangleAlertIcon } from 'lucide-react';
import { useParams } from 'react-router-dom';

import { ChannelHeader } from '@/components/molecules/channel/channelHeader';
import { Conversation } from '@/components/organisms/Conversation/Conversation';
import { useGetChannelById } from '@/hooks/channels/useGetChannelById';

export default function Channel() {
    const { channelId } = useParams();

    const { isFetching, data, isError } = useGetChannelById(channelId);
    const channelDetails = data?.getChannelById?.data;

    if (isFetching) {
        return (
            <div className="h-full flex-1 flex items-center justify-center">
                <Loader2Icon className="animate-spin size-6 text-muted-foreground" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="h-full flex-1 flex flex-col gap-y-2 items-center justify-center">
                <TriangleAlertIcon className="size-6 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Channel Not found</span>
            </div>
        );
    }

    return (
        <Conversation
            channelId={channelId}
            header={<ChannelHeader name={channelDetails?.name} />}
        />
    );
}
