
Router.route('/', {
    name: 'dashboard',
    waitOn: function() {
      return [
        Meteor.subscribe('opportunities', { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
        Meteor.subscribe('comments'),
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('writingquotes'),
        Meteor.subscribe('users'),
        Meteor.subscribe('reportslog')
      ];
    }
  });
