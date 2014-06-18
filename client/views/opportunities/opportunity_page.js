Template.opportunityPage.helpers({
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
	getSuggestedOpportunities: function(oppCategory) {

		

		if (Meteor.userId() == null){
			//if no on is logged in, only show public opps
			console.log("getSuggestedOpportunities no one logged in userid = " + Meteor.userId());
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}, createdByAdmin: '1'}, {sort: ["deadline", "asc"], limit: 5});

		} else {
			//otherwise shop user/public opps
			console.log("getSuggestedOpportunities logged in userid = " + Meteor.userId() + "opp id should not display = " + this._id);
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}, {sort: ["deadline", "asc"], limit: 5});
<<<<<<< HEAD
			//What is wrong with this query???
=======
			//this is a test for release candidate branch
>>>>>>> release-candidate-1
		}

		//return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, {sort: ["deadline", "asc"], limit: 5});
		
		

	},
	getTrendingOpps: function() {
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
});