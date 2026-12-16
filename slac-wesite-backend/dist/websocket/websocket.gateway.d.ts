import { Server, Socket } from 'socket.io';
import { MessageService } from '../message/message.service.js';
import { ChannelService } from '../channel/channel.service.js';
export declare class WebsocketGateway {
    private readonly messageService;
    private readonly channelService;
    constructor(messageService: MessageService, channelService: ChannelService);
    server: Server;
    handleJoin(socket: Socket, data: {
        channelId: number;
    }): Promise<{
        message: string;
        data?: undefined;
    } | {
        message: string;
        data: {
            roomId: string;
        };
    }>;
    handleLeave(socket: Socket, data: {
        channelId: number;
    }): Promise<{
        message: string;
        data?: undefined;
    } | {
        message: string;
        data: {
            roomId: string;
        };
    }>;
    handleMessage(socket: Socket, data: {
        channelId: number;
        body: string;
        image?: string | null;
    }): Promise<{
        message: string;
        data: {
            id: number;
            body: string;
            image: string;
            channelId: number;
            createdAt: Date;
            user: {
                id: number;
                name: string;
                username: string;
                avatar: string;
            };
        };
    }>;
}
