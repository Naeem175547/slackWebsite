import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';

import { ChannelResponse, FullChannelResponse } from './types/channel.type.js';
import { ChannelService } from './channel.service.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuards } from '../common/guards/auth.guard.js';

@UseGuards(AuthGuards)
@Resolver()
export class ChannelResolver {
  constructor(private readonly channelService: ChannelService) {}

  @Query(() => FullChannelResponse)
  getChannelById(
    @Args('channelId', { type: () => Int }) channelId: number,
    @Context() context: any,
  ) {
    const userId = context.req.user.id;

    return this.channelService.getChannelByIdService(channelId, userId);
  }

  @Mutation(() => ChannelResponse)
  getOrCreateDirectChannel(
    @Args('workspaceId', { type: () => Int }) workspaceId: number,
    @Args('memberId', { type: () => Int }) memberId: number,
    @Context() context: any,
  ) {
    return this.channelService.getOrCreateDirectChannelService(
      workspaceId,
      memberId,
      context.req.user.id,
    );
  }
}
