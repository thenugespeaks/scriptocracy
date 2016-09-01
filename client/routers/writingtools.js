// Router.route('myscripts/index/:limit?/', {
//   name: 'myscriptsIndex',
//   controller: MyScriptsController,
//   action: 'index',
// });
//
// Router.route('myscripts/casting/index/:limit?/', {
//   name: 'castingIndex',
//   controller: MyScriptsController,
//   action: 'index',
// });
//
// Router.route('myScripts', {
//     path: '/myscripts/',
//     waitOn: function() {
//       //return Meteor.subscribe('myscripts');
//       //actually points to myscriptsList
//       return [
//         Meteor.subscribe('myscripts'),
//         Meteor.subscribe('opportunities')
//       ];
//     },
//     controller: MyScriptsListController
//   });
//
//   Router.route('myscriptPage', {
//     path: '/myscripts/:_id',
//     waitOn: function() {
//
//       return [
//         Meteor.subscribe('opportunities'),
//         Meteor.subscribe('comments', this.params._id),
//         Meteor.subscribe('myscripts')
//       ];
//     },
//     data: function() {
//       return MyScripts.findOne(this.params._id);
//     }
//   });
//
//   Router.route('myscriptCastingPage', {
//     path: '/myscripts/casting/:_id',
//     waitOn: function() {
//
//       return [
//         Meteor.subscribe('actors'),
//         Meteor.subscribe('comments', this.params._id),
//         Meteor.subscribe('myscripts'),
//         Meteor.subscribe('scriptRoles')
//       ];
//     },
//     data: function() {
//       return MyScripts.findOne(this.params._id);
//     }
//   });
//
//   Router.route('myscriptCastingByRolesPage', {
//     path: '/myscripts/casting/roles/:_id',
//     waitOn: function() {
//
//       return [
//         Meteor.subscribe('actors'),
//         Meteor.subscribe('comments', this.params._id),
//         Meteor.subscribe('myscripts'),
//         Meteor.subscribe('scriptRoles')
//       ];
//     },
//     data: function() {
//       return MyScripts.findOne(this.params._id);
//     }
//   });
//
//   Router.route('myScriptSubmit', {
//     path: '/myscript/submit',
//     disableProgress: true,
//     data: function() {
//       return Meteor.subscribe('myscripts');
//     }
//   });
//
//   Router.route('rolesSubmit', {
//     path: '/myscript/casting/roles/submit',
//     disableProgress: true,
//     data: function() {
//       return [
//          Meteor.subscribe('myscripts'),
//          Meteor.subscribe('scriptRoles')
//       ];
//     }
//   });

  Router.route('writingScrippets', {
    path: '/writingScrippets/',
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

  // Router.route('saveNote', {
  //   path: '/myscripts/saveNote/:_id',
  //   waitOn: function() {
  //     //return Meteor.subscribe('myscripts');
  //     return [
  //       Meteor.subscribe('myscripts', this.params._id),
  //       Meteor.subscribe('opportunities')
  //     ];
  //   },
  //   controller: MyScriptsListController
  // });
