Actors = new Meteor.Collection('actors');

Meteor.methods({
	actors: function(actorAttributes) {
		var user = Meteor.user();
		//var quote = WritingQuotes.findOne(commentAttributes.writingQuoteId);
		var indexNum = Actors.find().count();


		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to submit an actor");

		actors = _.extend(_.pick(actorAttributes, 'id', 'Gender', 'FirstName','LastName','Email','Phone','Website','EthnicRegion','isSAGAFTRA', 'isEquity','AgeRangeMin','AgeRangeMax','Location','Notes','tags'), {

      Gender: actorAttributes.Gender,
    	FirstName: actorAttributes.FirstName,
    	LastName: actorAttributes.LastName,
    	Email: actorAttributes.Email,
    	Phone: actorAttributes.Phone,
    	Website: actorAttributes.Website,
    	EthnicRegion: actorAttributes.EthnicRegion,
		isSAGAFTRA: actorAttributes.isSAGAFTRA,
		isEquity: actorAttributes.isEquity,
    	AgeRangeMin: actorAttributes.AgeRangeMin,
		AgeRangeMax: actorAttributes.AgeRangeMax,
    	Location: actorAttributes.Location,
    	Notes: actorAttributes.Notes,
		tags: actorAttributes.tags,
		dateCreated: new Date(),
		dateUpdated: new Date(),
			ownerId: Meteor.userId()

		});


		var actorId = Actors.insert(actors);

		Actors.update( { _id: actorId }, { $set: { 'profile.image': actorAttributes.profileImage, 'profile.updatedAt': new Date() }} );

		return actorId;

	},
	watchActor: function(actorId, mode){
		var user = Meteor.user();
		console.log("inside watchActor: " + actorId + " mode: " + mode);
		//ensure user is logged in
		if (!user)
			throw new Meteor.Error(401, "You need to log in to watch this actor");

			if (mode.match('alreadyWatching'))
			{
				console.log("unwatching actor");
				Actors.update({
						_id: actorId,
						watchers: {userId: user._id}
					}, {
						$pull: {watchers: {userId: user._id}},
						$inc: {watches: -1}
					});

			}
			else {
				Actors.update({
						_id: actorId,
						watchers: {$ne: {userId: user._id}}
					}, {
						$addToSet: {watchers: {userId: user._id}},
						$inc: {watches: 1}
					});

			}

	},
	deleteWatcherFromActor: function(hddnActorScriptID){
		var user = Meteor.user();
		var params = hddnActorScriptID.split('-');
		var actorID = params[0];
		var myScriptId = params[1];
		//now we remove the watcher from the opportunity and decrement the watch count.

	console.log("unassigning actor");
	Actors.update({_id: actorID}, {$inc: {watches: -1}});
	Actors.update({_id: actorID}, {$pull: {watchers: { userId: Meteor.userId()}}});

		//db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}}, {$pull: {watchers: { userId: "F2LaFXa8ZCkYCrADH"}}});
		//db.opportunities.update({_id: "BbNdFjjaGhLpn7yrQ"}, {$inc: {"watches": -1}});
	 //Opportunities.update({_id: oppID}, {$inc: {watches: -1}}, false, false);
	 console.log("decrementing watches");
	}

});
