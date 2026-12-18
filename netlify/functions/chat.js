exports.handler = async (event) => {
  const { handleNetlifyChatEvent } = await import('../../frontend/shared/chatPolicy.js');
  return handleNetlifyChatEvent(event);
};
