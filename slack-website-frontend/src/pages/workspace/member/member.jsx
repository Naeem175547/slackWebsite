import { Loader2Icon, TriangleAlertIcon } from 'lucide-react';
import { useParams } from 'react-router-dom';

import { Conversation } from '@/components/organisms/Conversation/Conversation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useGetOrCreateDirectChannel } from '@/hooks/channels/useGetOrCreateDirectChannel';
import { useGetWorkspaceById } from '@/hooks/workspace/useGetWorkspaceById';

const MemberHeader = ({ name, image }) => (
    <div className="bg-white border-b h-[50px] flex items-center gap-2 px-4 overflow-hidden">
        <Avatar className="size-7">
            <AvatarImage src={image} className="rounded-md" />
            <AvatarFallback className="rounded-md bg-sky-500 text-white text-xs">
                {name.charAt(0).toUpperCase()}
            </AvatarFallback>
        </Avatar>
        <span className="text-lg font-semibold truncate">{name}</span>
    </div>
);

export default function Member() {
    const { workspaceId, memberId } = useParams();
    const { workspace } = useGetWorkspaceById(workspaceId);
    const { channel, isFetching, isError } = useGetOrCreateDirectChannel(workspaceId, memberId);

    const member = workspace?.members?.find((item) => String(item.user?.id) === String(memberId))?.user;

    if (isFetching) {
        return (
            <div className="h-full flex-1 flex items-center justify-center">
                <Loader2Icon className="animate-spin size-6 text-muted-foreground" />
            </div>
        );
    }

    if (isError || !channel) {
        return (
            <div className="h-full flex-1 flex flex-col gap-y-2 items-center justify-center">
                <TriangleAlertIcon className="size-6 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Member not found</span>
            </div>
        );
    }

    return (
        <Conversation
            channelId={channel.id}
            header={<MemberHeader name={member?.name || 'Member'} image={member?.avatar} />}
        />
    );
}
