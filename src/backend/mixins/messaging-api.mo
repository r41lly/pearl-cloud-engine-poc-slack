
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Types "../types/messaging";
import MessagingLib "../lib/messaging";

mixin (
  channels : Map.Map<Types.ChannelId, Types.Channel>,
  messages : Map.Map<Types.MessageId, Types.Message>,
  files : Map.Map<Types.FileId, Types.SharedFile>,
  videoCalls : Map.Map<Nat, Types.VideoCall>,
  nextChannelId : { var nextId : Nat },
  nextMessageId : { var nextId : Nat },
  nextFileId : { var nextId : Nat },
  nextCallId : { var nextId : Nat }
) {
  public shared ({ caller }) func createChannel(request : Types.CreateChannelRequest) : async Types.Channel {
    MessagingLib.createChannel(channels, request, caller, nextChannelId);
  };

  public query func getChannel(channelId : Types.ChannelId) : async ?Types.Channel {
    MessagingLib.getChannel(channels, channelId);
  };

  public query func listChannels(workspaceId : Types.WorkspaceId) : async [Types.Channel] {
    MessagingLib.listChannels(channels, workspaceId);
  };

  public shared ({ caller }) func deleteChannel(channelId : Types.ChannelId) : async Bool {
    MessagingLib.deleteChannel(channels, channelId, caller);
  };

  public shared ({ caller }) func sendMessage(request : Types.SendMessageRequest) : async Types.Message {
    MessagingLib.sendMessage(messages, request, caller, nextMessageId);
  };

  public query func getMessages(channelId : Types.ChannelId, limit : Nat, offset : Nat) : async [Types.Message] {
    MessagingLib.getMessages(messages, channelId, limit, offset);
  };

  public shared ({ caller }) func editMessage(messageId : Types.MessageId, newContent : Text) : async ?Types.Message {
    MessagingLib.editMessage(messages, messageId, newContent, caller);
  };

  public shared ({ caller }) func deleteMessage(messageId : Types.MessageId) : async Bool {
    MessagingLib.deleteMessage(messages, messageId, caller);
  };

  public query func searchMessages(request : Types.SearchMessagesRequest) : async Types.SearchMessagesResult {
    MessagingLib.searchMessages(messages, channels, request);
  };

  public shared ({ caller }) func uploadFile(name : Text, mimeType : Text, size : Nat, url : Text) : async Types.SharedFile {
    MessagingLib.uploadFile(files, name, mimeType, size, url, caller, nextFileId);
  };

  public query func getFiles(channelId : Types.ChannelId) : async [Types.SharedFile] {
    MessagingLib.getFiles(files, channelId);
  };

  public shared ({ caller }) func startVideoCall(channelId : Types.ChannelId) : async Types.VideoCall {
    MessagingLib.startVideoCall(videoCalls, channelId, caller, nextCallId);
  };

  public shared ({ caller }) func endVideoCall(callId : Nat) : async ?Types.VideoCall {
    MessagingLib.endVideoCall(videoCalls, callId, caller);
  };

  public query func getActiveVideoCall(channelId : Types.ChannelId) : async ?Types.VideoCall {
    MessagingLib.getActiveVideoCall(videoCalls, channelId);
  };
};
