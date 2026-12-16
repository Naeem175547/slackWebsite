import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

import { ChannelRepository } from './channel.repository.js';
import { canUserAccessChannel } from '../helper/canUserAccessChannel.js';
import { isUserMemberOfWorkspace } from '../helper/isUserMemberOfWorkspace.js';

@Injectable()
export class ChannelService {
  constructor(private readonly channelRepository: ChannelRepository) {}

  async getChannelByIdService(channelId: number, userId: number) {
    const channel =
      await this.channelRepository.getChannelWithAllDetails(channelId);

    if (!channel || !channel.workspace) {
      throw new NotFoundException('Channel not found with the provided ID');
    }

    if (!canUserAccessChannel(channel, userId)) {
      throw new UnauthorizedException(
        'User is not allowed to access this channel',
      );
    }

    return channel;
  }

  async getOrCreateDirectChannelService(
    workspaceId: number,
    memberId: number,
    userId: number,
  ) {
    const workspace =
      await this.channelRepository.getWorkspaceWithMembers(workspaceId);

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

    const existing = await this.channelRepository.findDirectChannel(
      workspaceId,
      dmUserA,
      dmUserB,
    );
    if (existing) {
      return existing;
    }

    return await this.channelRepository.createChannel({
      name: `dm-${dmUserA}-${dmUserB}`,
      isDirect: true,
      dmUserA,
      dmUserB,
      workspace,
    } as any);
  }
}
