Template.actorsPage.helpers({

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
	getUnionStatus: function() {
		var arrUnionStatus = [];
		if(this.isSAGAFTRA == 'SAG-AFTRA'){
			arrUnionStatus.push(this.isSAGAFTRA);
		}
		if (this.isEquity == 'Equity'){
			arrUnionStatus.push(this.isEquity);
		}
		return arrUnionStatus.join(', ').toString();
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
	getScriptList: function(){
    console.log("getScriptList for user " + Meteor.userId());
    console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
    return MyScripts.find({userId: Meteor.userId()});
  },
	getSuggestedOpportunities: function(oppCategory) {

		console.log("suggestedopps category = " + oppCategory);

		if (Meteor.userId() == null){
			//if no on is logged in, only show public opps
			console.log("getSuggestedOpportunities no one logged in userid = " + Meteor.userId());
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}, createdByAdmin: '1'}, {sort: ["deadline", "asc"], limit: 5});

		} else {
			//otherwise show user/public opps
			console.log("getSuggestedOpportunities logged in userid = " + Meteor.userId() + "opp id should not display = " + this._id);
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}, {sort: ["deadline", "asc"], limit: 5});
		}

		//return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, {sort: ["deadline", "asc"], limit: 5});



	},
	getTrendingOpps: function() {

		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
});

Template.actorsPage.events = {

	'click .savebttn': function(e) {
		e.preventDefault();
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');

		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");

		return true;
	},
	'click .assign-script-link': function(e) {
		e.preventDefault();
		console.log("assign-script-link click id" + this._id);

		$('input[id=hdnOppID]').val(this._id);
		return true;

	}


};
