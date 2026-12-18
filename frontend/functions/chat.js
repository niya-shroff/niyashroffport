import { handleNetlifyChatEvent } from '../shared/chatPolicy.js';

export const handler = (event) => handleNetlifyChatEvent(event);
