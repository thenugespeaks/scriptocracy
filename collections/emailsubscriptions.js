Meteor.methods({

  toggleEmailSubscription: function(userId, mode){
    var user = Meteor.user();
    console.log("inside toggleEmailSubscription: " + userId + " mode: " + mode);
    //ensure user is logged in
    if (!user)
      throw new Meteor.Error(401, "You need to log in to update your email subscription");


        console.log("updating email subscription");
        Meteor.users.update({
            _id: user._id
          },
          {$set: {'emailSubscription': mode}});

  }

});
