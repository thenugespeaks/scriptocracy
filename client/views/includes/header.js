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
	userIsAdmin: function() {
		//debugger;
		//var currentUser = Meteor.user()._id;
		
		//var adminUser = Meteor.users.find({'emails.address':'thenugespeaks@gmail.com'});

		//console.log('adminUser.email =' + Meteor.user()._id);
		//return Meteor.user()._id;
	}
});