/*
Meteor.publish('posts', function(sort, limit) {
	return Posts.find({}, {sort: sort, limit: limit});
});
*/

	//for production - modulus
	if (process.env.ROOT_URL == 'http://localhost:3000/') {
	//islocal
	}
	else
	{
	//is production
		if (process.NODE_ENV == 'stage') {

			console.log("This is the STAGING environment");

			process.env.MONGO_URL = 'mongodb://root:yqaq2Oxito@novus.modulusmongo.net:27017/jodyq6An?autoReconnect=true&connectTimeoutMS=60000';

		}
		else {
			console.log("This is the PRODUCTION environment");
			process.env.MONGO_URL = 'mongodb://thenugespeaks:dnguyen@novus.modulusmongo.net:27017/at2aVawu';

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
	return Opportunities.find({}, options);
});

Meteor.publish('singleOpportunity', function(id) {
	return id && Opportunities.find(id);
});

Meteor.publish('myscripts', function() {
	return MyScripts.find({userId: this.userId});
});

Meteor.publish('scriptRoles', function() {
	return ScriptRoles.find({userID: this.userId});
});

Meteor.publish('actorRoles', function() {
	return ActorRoles.find({userID: this.userId});
});

Meteor.publish('writingquotes', function() {
	return WritingQuotes.find({});
});

Meteor.publish('tags', function() {
	return Tags.find({});
});

Meteor.publish('users', function(options) {
	return Meteor.users.find({}, options);
});

Meteor.publish('actors', function() {
	return Actors.find({ownerId: this.userId});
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
