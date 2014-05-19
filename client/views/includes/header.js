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