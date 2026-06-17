import Map "mo:core/Map";
import MixinViews "mo:caffeineai-data-viewer/MixinViews";
import CommonTypes "types/common";
import WorkspaceTypes "types/workspaces";
import AuthTypes "types/auth";
import MessagingTypes "types/messaging";
import WorkspacesApi "mixins/workspaces-api";
import AuthApi "mixins/auth-api";
import MessagingApi "mixins/messaging-api";

actor {
  stable var workspaces : Map.Map<WorkspaceTypes.WorkspaceId, WorkspaceTypes.Workspace>;
  stable var members : Map.Map<Text, WorkspaceTypes.WorkspaceMember>;
  stable var users : Map.Map<AuthTypes.UserId, AuthTypes.User>;
  stable var sessions : Map.Map<Text, AuthTypes.Session>;
  stable var channels : Map.Map<MessagingTypes.ChannelId, MessagingTypes.Channel>;
  stable var messages : Map.Map<MessagingTypes.MessageId, MessagingTypes.Message>;
  stable var files : Map.Map<MessagingTypes.FileId, MessagingTypes.SharedFile>;
  stable var videoCalls : Map.Map<Nat, MessagingTypes.VideoCall>;

  stable var nextWorkspaceId : { var nextId : Nat };
  stable var nextChannelId : { var nextId : Nat };
  stable var nextMessageId : { var nextId : Nat };
  stable var nextFileId : { var nextId : Nat };
  stable var nextCallId : { var nextId : Nat };

  include WorkspacesApi(workspaces, members, nextWorkspaceId);
  include AuthApi(users, sessions);
  include MessagingApi(channels, messages, files, videoCalls, nextChannelId, nextMessageId, nextFileId, nextCallId);
  include MixinViews();
};
