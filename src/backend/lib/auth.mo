import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Blob "mo:core/Blob";
import Runtime "mo:core/Runtime";
import Types "../types/auth";

module {
  public type User = Types.User;
  public type AuthProvider = Types.AuthProvider;
  public type RegisterRequest = Types.RegisterRequest;
  public type LoginRequest = Types.LoginRequest;
  public type Session = Types.Session;

  func generateUserId(counter : Nat) : Principal {
    let bytes = Array.tabulate<Nat8>(29, func _ = 0);
    var n = counter;
    var i = 0;
    while (i < 29 and n > 0) {
      let _byteVal = Nat8.fromNat(n % 256);
      n /= 256;
      i += 1;
    };
    Blob.fromArray(bytes).fromBlob();
  };

  func findUserByEmail(users : Map.Map<Types.UserId, User>, email : Text) : ?User {
    for ((_, user) in users.entries()) {
      switch (user.email) {
        case (?userEmail) {
          if (userEmail == email) {
            return ?user;
          };
        };
        case (null) {};
      };
    };
    null;
  };

  func findUserByPrincipal(users : Map.Map<Types.UserId, User>, principal : Principal) : ?User {
    for ((_, user) in users.entries()) {
      switch (user.principal) {
        case (?userPrincipal) {
          if (Principal.equal(userPrincipal, principal)) {
            return ?user;
          };
        };
        case (null) {};
      };
    };
    null;
  };

  public func register(
    users : Map.Map<Types.UserId, User>,
    sessions : Map.Map<Text, Session>,
    request : RegisterRequest,
    caller : Principal
  ) : User {
    ignore sessions;

    switch (request.authProvider) {
      case (#internetIdentity) {
        switch (findUserByPrincipal(users, caller)) {
          case (?_) {
            Runtime.trap("User already registered with this principal");
          };
          case (null) {};
        };
      };
      case (#google) {
        switch (findUserByPrincipal(users, caller)) {
          case (?_) {
            Runtime.trap("User already registered with this principal");
          };
          case (null) {};
        };
      };
      case (#emailPassword) {
        switch (request.email) {
          case (?email) {
            switch (findUserByEmail(users, email)) {
              case (?_) {
                Runtime.trap("User already registered with this email");
              };
              case (null) {};
            };
          };
          case (null) {
            Runtime.trap("Email is required for email/password registration");
          };
        };
      };
    };

    let userId = switch (request.authProvider) {
      case (#internetIdentity) { caller };
      case (#google) { caller };
      case (#emailPassword) { generateUserId(users.size()) };
    };

    let user : User = {
      id = userId;
      principal = switch (request.authProvider) {
        case (#internetIdentity) { ?caller };
        case (#google) { ?caller };
        case (#emailPassword) { null };
      };
      email = request.email;
      displayName = request.displayName;
      avatarUrl = null;
      authProvider = request.authProvider;
      passwordHash = request.password;
      createdAt = Time.now().toNat();
    };

    users.add(userId, user);
    user;
  };

  public func login(
    users : Map.Map<Types.UserId, User>,
    sessions : Map.Map<Text, Session>,
    request : LoginRequest,
    caller : Principal
  ) : ?Session {
    let userOpt = switch (request.authProvider) {
      case (#internetIdentity) {
        findUserByPrincipal(users, caller);
      };
      case (#google) {
        findUserByPrincipal(users, caller);
      };
      case (#emailPassword) {
        switch (request.email) {
          case (?email) {
            switch (findUserByEmail(users, email)) {
              case (?foundUser) {
                switch (foundUser.passwordHash) {
                  case (?storedHash) {
                    switch (request.password) {
                      case (?providedPassword) {
                        if (storedHash == providedPassword) {
                          ?foundUser;
                        } else {
                          null;
                        };
                      };
                      case (null) { null };
                    };
                  };
                  case (null) { null };
                };
              };
              case (null) { null };
            };
          };
          case (null) { null };
        };
      };
    };

    switch (userOpt) {
      case (?u) {
        let token = u.id.toText() # "-" # Time.now().toText();
        let session : Session = {
          userId = u.id;
          token = token;
          expiresAt = (Time.now() + 86400000000000).toNat();
        };
        sessions.add(token, session);
        ?session;
      };
      case (null) { null };
    };
  };

  public func logout(
    sessions : Map.Map<Text, Session>,
    token : Text
  ) : Bool {
    switch (sessions.get(token)) {
      case (?_) {
        sessions.remove(token);
        true;
      };
      case (null) { false };
    };
  };

  public func getUser(
    users : Map.Map<Types.UserId, User>,
    userId : Types.UserId
  ) : ?User {
    users.get(userId);
  };

  public func getUserByPrincipal(
    users : Map.Map<Types.UserId, User>,
    principal : Principal
  ) : ?User {
    findUserByPrincipal(users, principal);
  };

  public func validateSession(
    users : Map.Map<Types.UserId, User>,
    sessions : Map.Map<Text, Session>,
    token : Text
  ) : ?User {
    switch (sessions.get(token)) {
      case (?session) {
        let now = Time.now().toNat();
        if (session.expiresAt > now) {
          users.get(session.userId);
        } else {
          sessions.remove(token);
          null;
        };
      };
      case (null) { null };
    };
  };
};
