Router.route('actors/index/:limit?/', {
  name: 'actorsIndex',
  waitOn: function() {
    return [
        Meteor.subscribe('invitations'),
        Meteor.subscribe('actors')
    ];
  },
  controller: ActorsController,
  action: 'index',
});

Router.route('actors/view/:_id?', {
  name: 'actorsView',
  waitOn: function() {
    return [
        Meteor.subscribe('invitations'),
        Meteor.subscribe('actors')
    ];
  },
  controller: ActorsController,
  action: 'view',
});

Router.route('actorsPage', {
  path: '/actors/actors_page/:_id?',
  waitOn: function() {
console.log("this.params._id = " + this.params._id);
    return [
    Meteor.subscribe('singleActor', this.params._id),
    //Meteor.subscribe('actors'),
    //Meteor.subscribe('opportunities', this.params._id, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
    //Meteor.subscribe('comments', this.params._id),
    Meteor.subscribe('comments'),
    Meteor.subscribe('myscripts'),
    Meteor.subscribe('scriptRoles'),
    Meteor.subscribe('users'),
    Meteor.subscribe("userData")
    ];
  },
  controller: ActorsController,
  data: function() {
    return Actors.findOne(this.params._id);
  }
});

Router.route('actorsEdit', {
  path: '/actors/:_id/edit',
  waitOn: function() {
    return [
    Meteor.subscribe('singleActor', this.params._id),
    Meteor.subscribe('actortags'),
    Meteor.subscribe('myscripts')
    ];
  },
  data: function() {
    console.log("router.js: actors edit id = " + this.params._id)
    return Actors.findOne(this.params._id);
  }
});

Router.route('actorsSubmit', {
  path: '/actors/submit/:actorName?',
  waitOn: function() {
    console.log("ROUTE actorsSubmit/this.actorName = " + this.params.actorName);
    return [
      Meteor.subscribe('actortags'),
      Meteor.subscribe('myscripts'),
      Meteor.subscribe('invitations')
    ];
  },
  disableProgress: true
});

// Router.route('actorsSubmit', {
//   path: '/actors/submit/:actorName?',
//   waitOn: function() {
//     console.log("ROUTE actorsSubmitExternal/this.actorName = " + this.params.actorName);
//
//     return [
//      Meteor.subscribe('users'),
//      Meteor.subscribe('userData'),
//      //Meteor.subscribe('acceptiInvitations', this.params._id)
//    ];
//
//   }
// });

/* EOF ACTORS */
