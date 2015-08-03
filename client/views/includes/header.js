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
		
		if (Meteor.user().profile.name){
			return Meteor.user().profile.name;
		} else { return '';}

	},
	getProfilePicture: function() {

		var pic = Meteor.users.findOne({_id: Meteor.userId()}).profile.image;

		if (pic) {

			return pic;
		} else return '/images/noimage.png';
	},
	hasScript: function() {
		var scriptCount = MyScripts.find({userId: Meteor.userId()}).count();

		if (scriptCount > 0) {
			return true;
		} else { return false;}
	}

	/*,
	isUserAdmin: function() {

		if (Meteor.user())
		{

			var userEmail = Meteor.user().emails[0].address;

			console.log("isadmin: " + userEmail);

			if (userEmail == 'admin@scriptocracy.com' || userEmail == 'admin@scriptocracy.net') {
				return true;
			} else return false;

		}

	}*/
});

Template.header.events({

	'click #btnLogout': function(e) {

		e.preventDefault();

		console.log('logging user out');
		Meteor.logout();
	}


});
