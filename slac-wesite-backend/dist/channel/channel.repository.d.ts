import { ChannelEntity } from './entity/channel.entity.js';
import { CreateChannelInput } from './dto/update.channel.input.js';
import { Repository } from 'typeorm/repository/Repository.js';
import { WorkspaceEntity } from '../workspace/entity/workspace.entity.js';
export declare class ChannelRepository {
    private channelRepository;
    private workspaceRepository;
    constructor(channelRepository: Repository<ChannelEntity>, workspaceRepository: Repository<WorkspaceEntity>);
    getWorkspaceWithMembers(workspaceId: number): Promise<WorkspaceEntity | null>;
    findDirectChannel(workspaceId: number, dmUserA: number, dmUserB: number): Promise<ChannelEntity | null>;
    createChannel(channelData: CreateChannelInput): Promise<any>;
    getAllChannels(): Promise<any[]>;
    getChannelById(channelId: number): Promise<any>;
    updateChannel(channelId: number, updateData: any): Promise<any>;
    deleteChannel(channelId: number): Promise<void>;
    getChannelWithAllDetails(channelId: number): Promise<ChannelEntity | null>;
}
