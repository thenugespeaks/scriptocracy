Template.UserDashboard.helpers({
	comments: function() {
		return Comments.find({postId: this._id});
	},
	getOppDescription: function() {
		return Opportunities.find({_id: this._id}, {message: 1});
	},
	getAssignedScripts: function() {

		console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
		console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	},
	getScriptCount: function() {
		return MyScripts.find({ userId: Meteor.userId()}).count();
	},
	getNumberAssignedScripts: function() {
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
	},
	getSuggestedOpportunities: function(oppCategory) {
		console.log("oppCategory = " + oppCategory);
		return Opportunities.find({category: oppCategory, _id: {$ne: this._id}}, {limit: 5});

	},
	getCurrentOppsCount: function() {
		return Opportunities.find({ deadline: {"$gt": new Date()}}, {sort: [["deadline", "asc"]]}).count();
	},
	getCurrentOppsByCategoryCount: function(category) {
		return Opportunities.find({ category: category, deadline: {"$gt": new Date()}}, {sort: [["deadline", "asc"]]}).count();
	},
	getUpcomingOpps: function() {
		return Opportunities.find({watchers: {userId: Meteor.userId()}, deadline: {"$gt": new Date()}}, {sort: [["deadline", "asc"]]});
	},
	getTrendingOpps: function() {
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
	getNewWeeklyOpps: function() {

		var d = new Date();
		d.setDate(d.getDate()-7);
		var d2 = new Date();
        d2.setDate(d2.getDate()-2);

		console.log("getNewWeeklyOpps " + d);

		//return Opportunities.find({submitted: {"$gt": d}});
		return Opportunities.find({ $and: [{ submitted: {$gte: d}, deadline: {$gte: d2}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] });

	},
	getActiveOppsCount: function() {

		var d = new Date();
		d.setDate(d.getDate()-2);

		//return Opportunities.find({deadline: {$gte: d}}).count();
		return Opportunities.find({ $and: [{ deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}).count();

	},
	getRandomQuote: function() {

		var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);

		console.log("randomIndex = " + randomIndex);
		console.log("quote count = " + WritingQuotes.find({randomIndex: randomIndex}).count());

		//throw new Meteor.Error(401, "What's up?");

		return WritingQuotes.find({randomIndex: randomIndex});
	},
	getAdminUsers: function() {
		console.log("getAdminUsers");
		return Meteor.users.find({},{$sort: ["createdAt", -1], limit: 25});
		//return Meteor.users.find();
	},
	getAdminReportLog: function() {
		return ReportsLog.find({}, {$sort: ["dateSent", -1], limit: 25});
	},
	getScripts: function() {
		//return MyScripts.find({userId: Meteor.userId()},{ 'opportunities.oppStatus' : 'Sent'});
		return MyScripts.find({userId: Meteor.userId()});

	},
	getOppsCountByScriptID: function(scriptID) {
		debugger;
		var scriptCount = MyScripts.find({_id: scriptID, 'opportunities.oppID' : {$exists: true}}).count();
		var scriptCount;
	},
	getScriptsOppsSent: function() {
		//return MyScripts.find({userId: Meteor.userId()},{ 'opportunities.oppStatus' : 'Sent'});
		return MyScripts.find({userId: Meteor.userId(), 'opportunities.oppStatus' : 'Sent'});

	},
	getSentSubmissionsCount: function(scriptID) {
		console.log("getSentSubmissionsCount: scriptID = " + scriptID);
		var scriptCount = MyScripts.find({userId: Meteor.userId(), _id: scriptID, 'opportunities.oppStatus' : 'Sent'}).count();
		console.log("getSentSubmissionsCount: scriptCount = " + scriptCount);
		return scriptCount;

	},
	getSentStatuses: function(oppStatus, oppID) {

		console.log("getSentStatuses: " + oppStatus + '-' + oppID);
		if (oppStatus == 'Sent')
		{
			return Opportunities.findOne({_id: oppID});
		}



	}
});
