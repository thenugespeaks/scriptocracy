
Meteor.methods({
  updateUser: function($profilename) {

    var user = Meteor.user();

    //ensure the user is logged in
    if (!user)
      throw new Meteor.Error(401, "You need to login to update your settings");

      /*
      var $email = userAttributes.email;
      var $username = userAttributes.username;
      var $profilename = userAttributes.profile.name;
      var $password = userAttributes.services.password;

      Meteor.users.update( { _id: Meteor.userId() }, { $set: { email: $email, username: $username, 'services.password': $password, 'profile.name': $profilename, 'profile.updatedAt': new Date() }} );
      */
      Meteor.users.update( { _id: Meteor.userId() }, { $set: { 'profile.name': $profilename, 'profile.updatedAt': new Date() }} );

      return true;

  },
  toggleHasWriting: function(userId, mode){
    Meteor.users.update({
        _id: userId
      },
      {$set: {'profile.hasWriting': mode}});
  },
  toggleHasWritingTools: function(userId, mode){
    Meteor.users.update({
        _id: userId
      },
      {$set: {'profile.hasWritingTools': mode}});
  },
  toggleHasCasting: function(userId, mode){
    Meteor.users.update({
        _id: userId
      },
      {$set: {'profile.hasCasting': mode}});
  },

  });
