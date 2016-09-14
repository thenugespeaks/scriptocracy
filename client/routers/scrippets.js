
  Router.route('scrippetsIndex', {
    path: '/scrippetsIndex/',
    waitOn: function() {

      return [
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('scrippets')
      ];
    },
    data: function() {
      return Scrippets.find();
    }
  });

  Router.route('writingChecklist', {
    path: '/writingChecklist/',
    waitOn: function() {

      return [
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
      ];
    },
    data: function() {
      return MyScripts.find({userId: Meteor.userId()});
    }
  });
