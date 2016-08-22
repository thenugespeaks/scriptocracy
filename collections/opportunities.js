Opportunities = new Meteor.Collection('opportunities');

Opportunities.allow({
	update: ownsDocument,
	remove: ownsDocument
});

Opportunities.deny({
	update: function(userId, opportunities, fieldNames) {
		//may only edit the following fields:
		return (_.without(fieldNames, 'url', 'title', 'deadline', 'message', 'category', 'location', 'additionalInfo','tags','createdByAdmin').length > 0);
	}
});

Meteor.methods({
	opportunity: function(oppAttributes) {

		var user = Meteor.user();

		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to post new opportunities");

		//ensure the post has a title
		if (!oppAttributes.title)
			throw new Meteor.Error(422, "Please fill in a title");

		//pick out the whitelisted keys
		var opportunity = _.extend(_.pick(oppAttributes, 'url', 'title', 'message', 'deadline', 'startdate', 'isRecurring', 'isOpenEnded', 'category', 'location', 'additionalInfo','tags','createdByAdmin'), {
			title: oppAttributes.title,
			userId: user._id,
			createdByAdmin : oppAttributes.createdByAdmin,
			author: user.profile.name,
			category: oppAttributes.category,
			location: oppAttributes.location,
			additionalInfo: oppAttributes.additionalInfo,
			isRecurring: oppAttributes.isRecurring,
			isOpenEnded: oppAttributes.isOpenEnded,
			start: new Date(oppAttributes.startdate),
			deadline: oppAttributes.deadline,
			message: oppAttributes.message,
			submitted: new Date(),
			commentsCount: 0,
			tags: oppAttributes.tags,
			isDraft: false,
			upvoters: [],
			votes: 0,
			watchers: [],
			watches: 0
		});

		var oppId = Opportunities.insert(opportunity);
		return oppId;
	},
	opportunityUpdate: function(oppId, oppAttributes) {

		var user = Meteor.user()

		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to login to upate opportunities");

		//ensure the post has a title
		if (!oppAttributes.title)
			throw new Meteor.Error(422, "Please fill in a title");

		//ensure the opp has a start date
		if (!oppAttributes.startdate)
			throw new Meteor.Error(422, "Please enter a start date");

		//pick out the whitelisted keys
		var oppProperties = _.extend(_.pick(oppAttributes, 'url', 'title', 'message', 'deadline', 'startdate', 'isRecurring', 'isOpenEnded', 'category', 'location', 'additionalInfo','tags','createdByAdmin'), {
			title: oppAttributes.title,
			userId: user._id,
			createdByAdmin : oppAttributes.createdByAdmin,
			author: user.profile.name,
			category: oppAttributes.category,
			location: oppAttributes.location,
			additionalInfo: oppAttributes.additionalInfo,
			isRecurring: oppAttributes.isRecurring,
			isOpenEnded: oppAttributes.isOpenEnded,
			startdate: new Date(oppAttributes.startdate),
			deadline: oppAttributes.deadline,
			message: oppAttributes.message,
			submitted: new Date(),
			commentsCount: 0,
			isDraft: false,
			tags: oppAttributes.tags,
			upvoters: [],
			votes: 0,
			watchers: [],
			watches: 0
		});

		var oppId = Opportunities.update(oppId, {$set: oppProperties});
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
