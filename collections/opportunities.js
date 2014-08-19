Opportunities = new Meteor.Collection('opportunities');

Opportunities.allow({
	update: ownsDocument,
	remove: ownsDocument
});

Opportunities.deny({
	update: function(userId, opportunities, fieldNames) {
		//may only edit the following fields:
		return (_.without(fieldNames, 'url', 'title', 'deadline', 'message', 'category', 'location', 'additionalInfo','tags').length > 0);
	}
});

Meteor.methods({
	opportunity: function(oppAttributes) {
		//debugger;
		var user = Meteor.user(),
		oppWithSameLink = Opportunities.findOne({url: oppAttributes.url});

		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to post new opportunities");

		//ensure the post has a title
		if (!oppAttributes.title)
			throw new Meteor.Error(422, "Please fill in a headline");

		//check that there are no previous posts with the same link
		if (oppAttributes.url && oppWithSameLink) {
			throw new Meteor.Error(302, 
				"This link has already been posted", 
				oppWithSameLink._id);
		}

		var createdByAdmin = '0';

		if (Meteor.user())
		{
			
			var userEmail = Meteor.user().emails[0].address;

			if (userEmail == 'admin@scriptocracy.com' || userEmail == 'admin@scriptocracy.net') {
				createdByAdmin = '1';
			} else createdByAdmin = '0';

		}

		//pick out the whitelisted keys
		var opportunity = _.extend(_.pick(oppAttributes, 'url', 'title', 'message', 'deadline', 'category', 'location', 'additionalInfo','tags'), {
			title: oppAttributes.title,
			userId: user._id,
			createdByAdmin : createdByAdmin,
			author: user.emails[0].address,
			category: oppAttributes.category,
			location: oppAttributes.location,
			additionalInfo: oppAttributes.additionalInfo,
			deadline: new Date(oppAttributes.deadline),
			message: oppAttributes.message,
			submitted: new Date(),
			commentsCount: 0,
			tags: oppAttributes.tags,
			upvoters: [], 
			votes: 0,
			watchers: [],
			watches: 0
		});

		//wait for 5 seconds
		/*if (! this.isSimulation) {
			var Future = Npm.require('fibers/future');
			var future = new Future();
			Meteor.setTimeout(function() {
				future.return();
			}, 5 * 1000);
			future.wait();
		}
		*/

		var oppId = Opportunities.insert(opportunity);
		return oppId;
	},
	
	upvoteOpp: function(oppId){
		var user = Meteor.user();
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to upvote");
		
		Opportunities.update({
	      _id: oppId, 
	      upvoters: {$ne: user._id}
	    }, {
	      $addToSet: {upvoters: user._id},
	      $inc: {votes: 1}
	    });
	},

	watchOpp: function(oppId, mode){
		var user = Meteor.user();
		console.log("inside watchOpp: " + oppId + " mode: " + mode);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to watch this opportunity");
		
			if (mode.match('alreadyWatching'))
			{
				console.log("unwatching opportunity");
				Opportunities.update({
			      _id: oppId, 
			      watchers: {userId: user._id}
			    }, {
			      $pull: {watchers: {userId: user._id}},
			      $inc: {watches: -1}
			    });

			}
			else {
				Opportunities.update({
			      _id: oppId, 
			      watchers: {$ne: {userId: user._id}}
			    }, {
			      $addToSet: {watchers: {userId: user._id}},
			      $inc: {watches: 1}
			    });

			}
		
	},
	deleteWatcherFromOpportunity: function(hddnOppScriptID){
		var user = Meteor.user();
		var params = hddnOppScriptID.split('-');
		var oppID = params[0];
		var myScriptId = params[1];
		//now we remove the watcher from the opportunity and decrement the watch count.
	 
	console.log("unassigning opportunity");
	Opportunities.update({_id: oppID}, {$inc: {watches: -1}});
	Opportunities.update({_id: oppID}, {$pull: {watchers: { userId: Meteor.userId()}}});

	  //db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}}, {$pull: {watchers: { userId: "F2LaFXa8ZCkYCrADH"}}});
	  //db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}});
	 //Opportunities.update({_id: oppID}, {$inc: {watches: -1}}, false, false);
	 console.log("decrementing watches");
	}

});
