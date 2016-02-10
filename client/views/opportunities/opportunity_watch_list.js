Template.opportunityWatchList.helpers({

	getAssignedScripts: function() {

		//console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}, {sort: ["deadline", "asc"]});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	}

});

Template.opportunityWatchList.events({
	'click .assign-script-link': function(e) {
		e.preventDefault();
		//console.log("assign-script-link click id" + this._id);

		$('input[id=hdnOppID]').val(this._id);
		return true;

	},
	'click .opp-detail-link': function(e) {
		e.preventDefault();
		Session.set('oppDetailId', this._id);
		//$('input[id=hdnActorID]').val(this._id);
		return true;

	}
});
