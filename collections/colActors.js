Actors = new Meteor.Collection('actors');

Meteor.methods({
	actorCount: function () {
		var aCount = Actors.find().count();
		return aCount;
	},
	actors: function(actorAttributes) {
		var user = Meteor.user();
		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to submit an actor");

		//validate form
		// if (!actorAttributes.FirstName)
		// console.debug("throwing error");
		// 	throw new Meteor.Error(422, "Please enter a first name");
		// if (!actorAttributes.LastName)
		// 	throw new Meteor.Error(422, "Please enter a last name");

		actors = _.extend(_.pick(actorAttributes, 'id', 'Gender', 'FirstName','LastName','Email','Phone','Website','Instagram','Twitter','EthnicRegion','isSAGAFTRA', 'isEquity','AgeRangeMin','AgeRangeMax','Location','Notes','VideoReel1','VideoReel2','VideoReel3','tags','ownerId'), {

      Gender: actorAttributes.Gender,
    	FirstName: actorAttributes.FirstName,
    	LastName: actorAttributes.LastName,
    	Email: actorAttributes.Email,
    	Phone: actorAttributes.Phone,
    	Website: actorAttributes.Website,
			Twitter: actorAttributes.Twitter,
			Instagram: actorAttributes.Instagram,
    	EthnicRegion: actorAttributes.EthnicRegion,
		isSAGAFTRA: actorAttributes.isSAGAFTRA,
		isEquity: actorAttributes.isEquity,
    	AgeRangeMin: actorAttributes.AgeRangeMin,
		AgeRangeMax: actorAttributes.AgeRangeMax,
    	Location: actorAttributes.Location,
    	Notes: actorAttributes.Notes,
			VideoReel1: actorAttributes.VideoReel1,
			VideoReel2: actorAttributes.VideoReel2,
			VideoReel3: actorAttributes.VideoReel3,
		tags: actorAttributes.tags,
		dateCreated: new Date(),
		dateUpdated: new Date(),
		ownerId: actorAttributes.ownerId,
		createdBy: Meteor.userId()
		});


		var actorId = Actors.insert(actors);

		Actors.update( { _id: actorId }, { $set: { 'profile.image': actorAttributes.profileImage, 'profile.updatedAt': new Date() }} );

		return actorId;

	},
	actorUpdate: function(actorId, actorAttributes) {
		var user = Meteor.user();

		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to submit an actor");

		//validate form
		if (!actorAttributes.FirstName)
			throw new Meteor.Error(422, "Please enter a first name");
		if (!actorAttributes.LastName)
			throw new Meteor.Error(422, "Please enter a last name");

		actorProperties = _.extend(_.pick(actorAttributes, 'id', 'Gender', 'FirstName','LastName','Email','Phone','Website','Instagram','Twitter','EthnicRegion','isSAGAFTRA', 'isEquity','AgeRangeMin','AgeRangeMax','Location','Notes', 'VideoReel1','tags'), {

      Gender: actorAttributes.Gender,
    	FirstName: actorAttributes.FirstName,
    	LastName: actorAttributes.LastName,
    	Email: actorAttributes.Email,
    	Phone: actorAttributes.Phone,
    	Website: actorAttributes.Website,
			Twitter: actorAttributes.Twitter,
			Instagram: actorAttributes.Instagram,
    	EthnicRegion: actorAttributes.EthnicRegion,
		isSAGAFTRA: actorAttributes.isSAGAFTRA,
		isEquity: actorAttributes.isEquity,
    	AgeRangeMin: actorAttributes.AgeRangeMin,
		AgeRangeMax: actorAttributes.AgeRangeMax,
    	Location: actorAttributes.Location,
    	Notes: actorAttributes.Notes,
			VideoReel1: actorAttributes.VideoReel1,
			VideoReel2: actorAttributes.VideoReel2,
			VideoReel3: actorAttributes.VideoReel3,
		tags: actorAttributes.tags,
		'profile.updatedAt': new Date(),
		dateUpdated: new Date()
		});

		var actorId = Actors.update(actorId, {$set: actorProperties});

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
