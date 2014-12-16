Meteor.methods({

  oppBlacklist: function(userId, oppID, oppTitle){
    var user = Meteor.user();
    console.log("inside oppBlacklist: " + userId + " opp: " + oppID + " - " + oppTitle);
    //ensure user is logged in
    if (!user)
      throw new Meteor.Error(401, "You need to log in to update your email subscription");


        console.log("updating user opp blacklist");


        Meteor.users.update({
            _id: user._id
          },
          {
            $addToSet: {
              oppBlacklist: oppID
              
              }

          });




  }

});
