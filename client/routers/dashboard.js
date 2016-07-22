Router.route('/dashboard', {
    name: 'dashboard',
    waitOn: function() {
      return [
        Meteor.subscribe('opportunities', { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
        Meteor.subscribe('comments'),
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('writingquotes'),
        Meteor.subscribe('users'),
        Meteor.subscribe('userData'),
        Meteor.subscribe('twitterSearches', {userId: Meteor.userId()}),
        //Meteor.subscribe('reportsLog'),
        Meteor.subscribe('notifications')
      ];
    }
  });

/*

if (isLoggedIn()){
    Router.go("dashboard");

    if (Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting){
        Router.go("dashboard");
    } else {
        //hasCasting
        Router.go("actorsIndex");
    }


} else {

    Router.go("usersLogin");

}

    */
