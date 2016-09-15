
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

  Router.route('scrippetsPageView', {
    path: '/writingtools/scrippet_view/:_id?',
    waitOn: function() {
        console.log("ROUTE scrippet_view/this._id = " + this.params._id);
      return [
        //Meteor.subscribe('opportunities'),
         Meteor.subscribe('scrippets', this.params._id, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
         Meteor.subscribe('comments', this.params._id),
         Meteor.subscribe('myscripts'),
         Meteor.subscribe('users'),
         Meteor.subscribe("userData")
      ];
    },
    data: function() {
      return Scrippets.findOne(this.params._id);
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
