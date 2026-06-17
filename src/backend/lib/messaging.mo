
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/messaging";

module {
  public type Channel = Types.Channel;
  public type Message = Types.Message;
  public type SharedFile = Types.SharedFile;
  public type VideoCall = Types.VideoCall;
  public type CreateChannelRequest = Types.CreateChannelRequest;
  public type SendMessageRequest = Types.SendMessageRequest;
  public type SearchMessagesRequest = Types.SearchMessagesRequest;
  public type SearchMessagesResult = Types.SearchMessagesResult;

  public func createChannel(
    channels : Map.Map<Types.ChannelId, Channel>,
    request : CreateChannelRequest,
    caller : Principal,
    nextChannelId : { var nextId : Nat }
  ) : Channel {
    let id = nextChannelId.nextId;
    nextChannelId.nextId += 1;
    let channel : Channel = {
      id;
      workspaceId = request.workspaceId;
      name = request.name;
      description = request.description;
      isDirectMessage = request.isDirectMessage;
      createdBy = caller;
      createdAt = 0;
    };
    channels.add(id, channel);
    channel;
  };

  public func getChannel(
    channels : Map.Map<Types.ChannelId, Channel>,
    channelId : Types.ChannelId
  ) : ?Channel {
    channels.get(channelId);
  };

  public func listChannels(
    channels : Map.Map<Types.ChannelId, Channel>,
    workspaceId : Types.WorkspaceId
  ) : [Channel] {
    let result = List.empty<Channel>();
    for ((_id, channel) in channels.entries()) {
      if (channel.workspaceId == workspaceId) {
        result.add(channel);
      };
    };
    result.toArray();
  };

  public func deleteChannel(
    channels : Map.Map<Types.ChannelId, Channel>,
    channelId : Types.ChannelId,
    caller : Principal
  ) : Bool {
    switch (channels.get(channelId)) {
      case (?channel) {
        if (channel.createdBy != caller) {
          return false;
        };
        channels.remove(channelId);
        true;
      };
      case (null) { false };
    };
  };

  public func sendMessage(
    messages : Map.Map<Types.MessageId, Message>,
    request : SendMessageRequest,
    caller : Principal,
    nextMessageId : { var nextId : Nat }
  ) : Message {
    let id = nextMessageId.nextId;
    nextMessageId.nextId += 1;
    let message : Message = {
      id;
      channelId = request.channelId;
      authorId = caller;
      content = request.content;
      createdAt = 0;
      editedAt = null;
      fileIds = request.fileIds;
    };
    messages.add(id, message);
    message;
  };

  public func getMessages(
    messages : Map.Map<Types.MessageId, Message>,
    channelId : Types.ChannelId,
    limit : Nat,
    offset : Nat
  ) : [Message] {
    let result = List.empty<Message>();
    for ((_id, message) in messages.entries()) {
      if (message.channelId == channelId) {
        result.add(message);
      };
    };
    let allMessages = result.toArray();
    let start = if (offset > allMessages.size()) { allMessages.size() } else { offset };
    let end = if (start + limit > allMessages.size()) { allMessages.size() } else { start + limit };
    if (start >= allMessages.size()) {
      [];
    } else {
      Array.tabulate<Message>(end - start, func(i) { allMessages[start + i] });
    };
  };

  public func editMessage(
    messages : Map.Map<Types.MessageId, Message>,
    messageId : Types.MessageId,
    newContent : Text,
    caller : Principal
  ) : ?Message {
    switch (messages.get(messageId)) {
      case (?message) {
        if (message.authorId != caller) {
          return null;
        };
        let updated : Message = {
          message with
          content = newContent;
          editedAt = ?0;
        };
        messages.add(messageId, updated);
        ?updated;
      };
      case (null) { null };
    };
  };

  public func deleteMessage(
    messages : Map.Map<Types.MessageId, Message>,
    messageId : Types.MessageId,
    caller : Principal
  ) : Bool {
    switch (messages.get(messageId)) {
      case (?message) {
        if (message.authorId != caller) {
          return false;
        };
        messages.remove(messageId);
        true;
      };
      case (null) { false };
    };
  };

  public func searchMessages(
    messages : Map.Map<Types.MessageId, Message>,
    channels : Map.Map<Types.ChannelId, Channel>,
    request : SearchMessagesRequest
  ) : SearchMessagesResult {
    let result = List.empty<Message>();
    let searchQuery = request.searchQuery;
    for ((_id, message) in messages.entries()) {
      let channelOpt = channels.get(message.channelId);
      let inWorkspace = switch (channelOpt) {
        case (?channel) { channel.workspaceId == request.workspaceId };
        case (null) { false };
      };
      let inChannel = switch (request.channelId) {
        case (?cid) { message.channelId == cid };
        case (null) { true };
      };
      if (inWorkspace and inChannel and Text.contains(message.content, #text searchQuery)) {
        result.add(message);
      };
    };
    let resultArray = result.toArray();
    { messages = resultArray; totalCount = resultArray.size() };
  };

  public func uploadFile(
    files : Map.Map<Types.FileId, SharedFile>,
    name : Text,
    mimeType : Text,
    size : Nat,
    url : Text,
    caller : Principal,
    nextFileId : { var nextId : Nat }
  ) : SharedFile {
    let id = nextFileId.nextId;
    nextFileId.nextId += 1;
    let file : SharedFile = {
      id;
      name;
      mimeType;
      size;
      uploadedBy = caller;
      uploadedAt = 0;
      url;
    };
    files.add(id, file);
    file;
  };

  public func getFiles(
    files : Map.Map<Types.FileId, SharedFile>,
    channelId : Types.ChannelId
  ) : [SharedFile] {
    let result = List.empty<SharedFile>();
    for ((_id, file) in files.entries()) {
      result.add(file);
    };
    result.toArray();
  };

  public func startVideoCall(
    videoCalls : Map.Map<Nat, VideoCall>,
    channelId : Types.ChannelId,
    caller : Principal,
    nextCallId : { var nextId : Nat }
  ) : VideoCall {
    let id = nextCallId.nextId;
    nextCallId.nextId += 1;
    let call : VideoCall = {
      id;
      channelId;
      startedBy = caller;
      startedAt = 0;
      endedAt = null;
      participants = [caller];
    };
    videoCalls.add(id, call);
    call;
  };

  public func endVideoCall(
    videoCalls : Map.Map<Nat, VideoCall>,
    callId : Nat,
    caller : Principal
  ) : ?VideoCall {
    switch (videoCalls.get(callId)) {
      case (?call) {
        if (call.startedBy != caller) {
          return null;
        };
        let updated : VideoCall = {
          call with
          endedAt = ?0;
          participants = [];
        };
        videoCalls.add(callId, updated);
        ?updated;
      };
      case (null) { null };
    };
  };

  public func getActiveVideoCall(
    videoCalls : Map.Map<Nat, VideoCall>,
    _channelId : Types.ChannelId
  ) : ?VideoCall {
    for ((_id, call) in videoCalls.entries()) {
      if (call.channelId == _channelId and call.endedAt == null) {
        return ?call;
      };
    };
    null;
  };
};
