Meteor.subscribe('users');
Meteor.subscribe('userData');
Meteor.subscribe('myscripts');

Template.header.helpers({
	activeRouteClass: function() {
		var args = Array.prototype.slice.call(arguments, 0);
		args.pop();

		var active = _.any(args, function(name) {

			//console.log("route name = " + Router.current().route.name);

			if (Router.current() == null){
				return false;
			}
			else{
				return Router.current().route.name === name;
			}

		});

		//console.log("activeRouteClass active = " + active);

		return active && 'active';

	},
	getProfileName: function() {

		if (Meteor.user()){
			//return Meteor.user().profile.name;
			return Meteor.users.findOne({_id: Meteor.userId()}).profile.name;
		} else { return '';}

	},
	getProfilePicture: function() {

		if (Meteor.user()){
			var pic = Meteor.users.findOne({_id: Meteor.userId()}).profile.image;
			if (pic) {

				return pic;
			} else return '/images/noimage.png';
		}
	},
	hasScript: function() {
		var scriptCount = MyScripts.find({userId: Meteor.userId()}).count();

		if (scriptCount > 0) {
			return true;
		} else { return false;}
	},
	hasWriting: function() {
		if (Meteor.user()){
			return Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting;
		} else { return false;}
	},
	hasWritingTools: function() {
		if (Meteor.user()){
			return Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWritingTools;
		} else { return false;}
	},
	hasCasting: function() {
		if (Meteor.user()){
			return Meteor.users.findOne({_id: Meteor.userId()}).profile.hasCasting;
		} else { return false;}
	}
});

Template.header.events({

	'click #btnLogout': function(e) {
		e.preventDefault();
		console.log('logging user out');
		Meteor.logout();
		Router.go('usersLogin');

	},
	'click .search-menu-actors': function(e) {
		e.preventDefault();

      Session.set('searchCategoryParms', '');
      Session.set('searchTagParms', '');
      Session.set('searchActorTextParms', '');
      Session.set('searchLocationMSParms', '');
      Session.set('searchEthnicityParms', '');
      Session.set('searchUnionParms', '');
      Session.set('searchEquityParms', '');
      Session.set('searchGenderParms', '');
      Session.set('searchTagsParms', '');

	  Router.go('actorsIndex');

	}


});
