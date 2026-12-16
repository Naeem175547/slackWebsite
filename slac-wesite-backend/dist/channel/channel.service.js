var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, UnauthorizedException, } from '@nestjs/common';
import { ChannelRepository } from './channel.repository.js';
import { canUserAccessChannel } from '../helper/canUserAccessChannel.js';
import { isUserMemberOfWorkspace } from '../helper/isUserMemberOfWorkspace.js';
let ChannelService = class ChannelService {
    channelRepository;
    constructor(channelRepository) {
        this.channelRepository = channelRepository;
    }
    async getChannelByIdService(channelId, userId) {
        const channel = await this.channelRepository.getChannelWithAllDetails(channelId);
        if (!channel || !channel.workspace) {
            throw new NotFoundException('Channel not found with the provided ID');
        }
        if (!canUserAccessChannel(channel, userId)) {
            throw new UnauthorizedException('User is not allowed to access this channel');
        }
        return channel;
    }
    async getOrCreateDirectChannelService(workspaceId, memberId, userId) {
        const workspace = await this.channelRepository.getWorkspaceWithMembers(workspaceId);
        if (!workspace) {
            throw new NotFoundException('Workspace not found');
        }
        if (!isUserMemberOfWorkspace(workspace, userId)) {
            throw new UnauthorizedException('You are not a member of this workspace');
        }
        if (!isUserMemberOfWorkspace(workspace, memberId)) {
            throw new BadRequestException('User is not a member of this workspace');
        }
        const dmUserA = Math.min(userId, memberId);
        const dmUserB = Math.max(userId, memberId);
        const existing = await this.channelRepository.findDirectChannel(workspaceId, dmUserA, dmUserB);
        if (existing) {
            return existing;
        }
        return await this.channelRepository.createChannel({
            name: `dm-${dmUserA}-${dmUserB}`,
            isDirect: true,
            dmUserA,
            dmUserB,
            workspace,
        });
    }
};
ChannelService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ChannelRepository])
], ChannelService);
export { ChannelService };
//# sourceMappingURL=channel.service.js.map