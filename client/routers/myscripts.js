Router.route('myscripts/index/:limit?/', {
  name: 'myscriptsIndex',
  controller: MyScriptsController,
  action: 'index',
});

Router.route('myscripts/casting/index/:limit?/', {
  name: 'castingIndex',
  controller: MyScriptsController,
  action: 'index',
});

Router.route('myScripts', {
    path: '/myscripts/',
    waitOn: function() {
      //return Meteor.subscribe('myscripts');
      //actually points to myscriptsList
      return [
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('opportunities')
      ];
    },
    controller: MyScriptsListController
  });

  Router.route('myscriptPage', {
    path: '/myscripts/:_id',
    waitOn: function() {

      return [
        Meteor.subscribe('opportunities'),
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
      ];
    },
    data: function() {
      return MyScripts.findOne(this.params._id);
    }
  });

  Router.route('myscriptCastingPage', {
    path: '/myscripts/casting/:_id',
    waitOn: function() {

      return [
        Meteor.subscribe('actors'),
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('scriptRoles')
      ];
    },
    data: function() {
      return MyScripts.findOne(this.params._id);
    }
  });

  Router.route('myscriptCastingByRolesPage', {
    path: '/myscripts/casting/roles/:_id',
    waitOn: function() {
        console.log("ROUTE /myscripts/casting/roles/:_id = " + this.params._id);
      return [
        Meteor.subscribe('actors'),
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts'),
        Meteor.subscribe('scriptRoles'),
        Meteor.subscribe('actorRoles')
      ];
    },
    data: function() {
      return MyScripts.findOne(this.params._id);
    }
  });

  Router.route('castingPageShared', {
    path: '/myscripts/casting/shared/:_id/:userId',
    waitOn: function() {
        console.log("ROUTE /myscripts/casting/shared/:_id = " + this.params._id + " userId = " + this.params.userId);
      return [
        Meteor.subscribe('actorsShared', this.params.userId),
        Meteor.subscribe('myscriptsShared', this.params._id),
        Meteor.subscribe('scriptRolesShared', this.params._id),
        Meteor.subscribe('actorRolesShared', this.params._id)
      ];
    },
    data: function() {
      return MyScripts.findOne(this.params._id);
    }
  });

  Router.route('myScriptSubmit', {
    path: '/myscript/submit',
    disableProgress: true,
    data: function() {
      return Meteor.subscribe('myscripts');
    }
  });

  Router.route('rolesSubmit', {
    path: '/myscript/casting/roles/submit',
    disableProgress: true,
    data: function() {
      return [
         Meteor.subscribe('myscripts'),
         Meteor.subscribe('scriptRoles')
      ];
    }
  });

  Router.route('myscriptsList', {
    path: '/myscriptsList/',
    waitOn: function() {

      return [
        Meteor.subscribe('opportunities'),
        Meteor.subscribe('comments', this.params._id),
        Meteor.subscribe('myscripts')
      ];
    },
    data: function() {
      return MyScripts.find({userId: Meteor.userId()});
    }
  });

  Router.route('saveNote', {
    path: '/myscripts/saveNote/:_id',
    waitOn: function() {
      //return Meteor.subscribe('myscripts');
      return [
        Meteor.subscribe('myscripts', this.params._id),
        Meteor.subscribe('opportunities')
      ];
    },
    controller: MyScriptsListController
  });
