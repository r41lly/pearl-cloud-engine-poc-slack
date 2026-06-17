import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Types "../types/auth";
import AuthLib "../lib/auth";

mixin (
  users : Map.Map<Types.UserId, Types.User>,
  sessions : Map.Map<Text, Types.Session>
) {
  public shared ({ caller }) func register(request : Types.RegisterRequest) : async Types.User {
    AuthLib.register(users, sessions, request, caller);
  };

  public shared ({ caller }) func login(request : Types.LoginRequest) : async ?Types.Session {
    AuthLib.login(users, sessions, request, caller);
  };

  public shared func logout(token : Text) : async Bool {
    AuthLib.logout(sessions, token);
  };

  public query func getUser(userId : Types.UserId) : async ?Types.User {
    AuthLib.getUser(users, userId);
  };

  public shared func validateSession(token : Text) : async ?Types.User {
    AuthLib.validateSession(users, sessions, token);
  };
};
