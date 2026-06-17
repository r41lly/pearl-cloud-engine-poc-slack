import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type User = {
    id : UserId;
    principal : ?Principal;
    email : ?Text;
    displayName : ?Text;
    avatarUrl : ?Text;
    authProvider : AuthProvider;
    passwordHash : ?Text;
    createdAt : Timestamp;
  };

  public type AuthProvider = {
    #internetIdentity;
    #emailPassword;
    #google;
  };

  public type RegisterRequest = {
    email : ?Text;
    password : ?Text;
    displayName : ?Text;
    authProvider : AuthProvider;
  };

  public type LoginRequest = {
    email : ?Text;
    password : ?Text;
    authProvider : AuthProvider;
  };

  public type Session = {
    userId : UserId;
    token : Text;
    expiresAt : Timestamp;
  };
};
