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
		console.log("oppCategory = " + oppCategory);
		return Opportunities.find({category: oppCategory, _id: {$ne: this._id}}, {limit: 5});
		
	}
});