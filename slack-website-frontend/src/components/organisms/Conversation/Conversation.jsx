import { useEffect, useRef } from 'react';

import ChatInput from '@/components/molecules/ChatInput/ChatInput';
import { Message } from '@/components/molecules/Message/Message';
import { useAuth } from '@/hooks/context/useAuth';
import { useChannelMessages } from '@/hooks/context/useChannelMessages';
import { useSocket } from '@/hooks/context/useSocket';
import { useGetPaginatedMessages } from '@/hooks/messages/useGetPaginatedMessages';

export const Conversation = ({ channelId, header }) => {
    const { joinChannel } = useSocket();
    const { auth } = useAuth();
    const currentUserId = auth?.user?.id;
    const { messageList, setMessageList } = useChannelMessages();
    const messageContainerRef = useRef(null);

    const {
        messages,
        isFetching: isFetchingMessages,
        isError: isMessagesError,
    } = useGetPaginatedMessages({ channelId });

    useEffect(() => {
        if (channelId) {
            joinChannel(channelId);
        }
    }, [joinChannel, channelId]);

    useEffect(() => {
        setMessageList([]);
    }, [channelId, setMessageList]);

    useEffect(() => {
        if (!isFetchingMessages && !isMessagesError) {
            setMessageList([...messages].reverse());
        }
    }, [isFetchingMessages, isMessagesError, messages, setMessageList]);

    useEffect(() => {
        const container = messageContainerRef.current;
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }, [messageList]);

    return (
        <div className="flex flex-col h-full">
            {header}

            <div ref={messageContainerRef} className="flex-1 min-h-0 overflow-y-auto">
                {messageList?.map((message) => (
                    <Message
                        key={message.id}
                        body={message.body}
                        authorImage={message.user?.avatar}
                        authorName={message.user?.username || 'Unknown user'}
                        createdAt={message.createdAt}
                        image={message.image}
                        isOwn={currentUserId != null && String(message.user?.id) === String(currentUserId)}
                    />
                ))}
            </div>

            <ChatInput />
        </div>
    );
};
