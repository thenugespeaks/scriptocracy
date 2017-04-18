/*
Meteor.publish('posts', function(sort, limit) {
	return Posts.find({}, {sort: sort, limit: limit});
});
*/

	//for production - modulus
	if (process.env.ROOT_URL == 'http://localhost:3000/') {
	//islocal
	console.log("this is LOCAL")
		process.env.MONGO_URL = 'mongodb://scriptocracy-staging:XW9SVflBmze3TIMU@cluster0-shard-00-00-tzsmr.mongodb.net:27017,cluster0-shard-00-01-tzsmr.mongodb.net:27017,cluster0-shard-00-02-tzsmr.mongodb.net:27017/admin?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin';
		//process.env.MONGO_OPLOG_URL = 'mongodb://admin:5PxfA3cYjhq7reW8@cluster0-shard-00-00-tzsmr.mongodb.net:27017,cluster0-shard-00-01-tzsmr.mongodb.net:27017,cluster0-shard-00-02-tzsmr.mongodb.net:27017/local?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin';

		console.log("process.env.MONGO_URL = " + process.env.MONGO_URL);
		console.log("process.env.MONGO_OPLOG_URL = " + process.env.MONGO_OPLOG_URL);

	}
	else
	{
	//is production
		if (process.env.NODE_ENV == 'stage') {

			console.log("This is the STAGING environment");

			//process.env.MONGO_URL = 'mongodb://root:yqaq2Oxito@novus.modulusmongo.net:27017/jodyq6An?autoReconnect=true&connectTimeoutMS=60000';
			//process.env.MONGO_URL = 'mongodb://admin:XW9SVflBmze3TIMU@cluster0-shard-00-00-tzsmr.mongodb.net:27017,cluster0-shard-00-01-tzsmr.mongodb.net:27017,cluster0-shard-00-02-tzsmr.mongodb.net:27017/Scriptocracy-Staging?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin';
			//process.env.MONGO_OPLOG_URL = 'mongodb://admin:5PxfA3cYjhq7reW8@cluster0-shard-00-00-tzsmr.mongodb.net:27017,cluster0-shard-00-01-tzsmr.mongodb.net:27017,cluster0-shard-00-02-tzsmr.mongodb.net:27017/local?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin';

			console.log("process.env.MONGO_URL = " + process.env.MONGO_URL);
			console.log("process.env.MONGO_OPLOG_URL = " + process.env.MONGO_OPLOG_URL);
		}
		else {
			console.log("This is the PRODUCTION environment");
			//process.env.MONGO_URL = 'mongodb://thenugespeaks:dnguyen@novus.modulusmongo.net:27017/at2aVawu?autoReconnect=true&connectTimeoutMS=60000';

		}

	}
/*
Meteor.publish('posts', function(options) {
	return Posts.find({}, options);
});
*/

Meteor.publish('singlePost', function(id) {
	return id && Posts.find(id);
});

Meteor.publish('comments', function(postId) {
	return Comments.find({postId: postId});
});

Meteor.publish('notifications', function() {
	return Notifications.find({userId: this.userId});
});

Meteor.publish('opportunities', function(options) {
	return Opportunities.find({
		$or: [
        {userId: this.userId},
        {createdByAdmin: '1'}
        ]

	}, options);
});

// Meteor.publish('singleOpportunity', function(id) {
// 	return id && Opportunities.find(id);
// });

Meteor.publish('myscripts', function() {
	return MyScripts.find({userId: this.userId});
});

Meteor.publish('scriptRoles', function() {
	return ScriptRoles.find({userID: this.userId});
});

Meteor.publish('actorRoles', function() {
	return ActorRoles.find({userID: this.userId});
});

Meteor.publish('myscriptsShared', function(id) {
	return MyScripts.find({_id: id});
});

Meteor.publish('scriptRolesShared', function(id) {
	return ScriptRoles.find({scriptID: id});
});

Meteor.publish('actorRolesShared', function(id) {
	return ActorRoles.find({scriptID: id});
});

Meteor.publish('actorsShared', function(id) {
	return Actors.find({ownerId: id});
});

Meteor.publish('writingquotes', function() {
	return WritingQuotes.find({});
});

Meteor.publish('scrippets', function() {
	return Scrippets.find({});
});

Meteor.publish('tags', function() {
	return Tags.find({});
});

Meteor.publish('users', function(options) {
	return Meteor.users.find({}, options);
});

Meteor.publish('invitations', function() {
	return Invitations.find();
});

Meteor.publish('acceptiInvitations', function(id) {
	return id && Invitations.find(id);
});

Meteor.publish('actors', function(err) {
	var ownerId = "";

	//make sure user is logged in.  Could be coming from external link of email
	if (this.userId != null){
		//is this account an org or a individual?
		var isOrg = Meteor.users.findOne({_id: this.userId}).profile.isOrg;
		var accountEmail = Meteor.users.findOne({_id: this.userId}).emails[0].address;
		//console.log('accountEmail: ' + accountEmail);

		if(isOrg != undefined){
			if (isOrg == 'true' || isOrg == true){
				ownerId = this.userId;
				//just return actors for this org
				//console.log('is org, just return actors for this org');
				return Actors.find({ownerId: ownerId});
			}
		} else {
			//use accounts invitationHostID
			if (accountEmail != ""){
				//console.log('lookup invitation');
				if (Invitations.findOne({email: accountEmail}) != undefined){
					ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
					//console.log("publishing actors for org and invidual: " + ownerId + ", " + this.userId);
					return Actors.find({ownerId: { $in: [ownerId, this.userId]}});
				} else {
					//invite doesn't exist.  Set ownerId = userId
					//console.log('invitation not exist. set ownerId = userId: ' + this.userId);
					ownerId = this.userId;
					//just return actors for this user
					return Actors.find({ownerId: ownerId});
				}
			}
		}
	} else {
		//MeteorisFlash.set('danger', 'User must login');
		 //Router.render('usersLogin');
		//throw new Meteor.Error(err);
	}
	if (err) {
		return false;
	};


});

Meteor.publish('actortags', function() {
	return ActorTags.find({});
});

Meteor.publish('singleActor', function(id) {
	return id && Actors.find(id);
});

Meteor.publish("userData", function () {
	if (this.userId) {
		return Meteor.users.find({_id: this.userId},
		{fields: {_id: 1, 'profile.name': 1, 'profile.image': 1, 'oppBlacklist':1}});
	} else {
		this.ready();
	}
});

Meteor.publish('reportslog', function(options) {
	return ReportsLog.find({}, options);
});

Meteor.publish('Images', function(options) {
	return Images.find({}, options);
});

Meteor.publish("twitterSearches", function(){
	if (this.userId != null){
		return TwitterSearches.find({userId: this.userId});
	}

});
