import { isUserMemberOfWorkspace } from './isUserMemberOfWorkspace.js';

export function canUserAccessChannel(channel: any, userId: number) {
  if (!channel?.workspace || !isUserMemberOfWorkspace(channel.workspace, userId)) {
    return false;
  }
  if (!channel.isDirect) {
    return true;
  }
  return channel.dmUserA === userId || channel.dmUserB === userId;
}
