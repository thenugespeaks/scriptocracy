Template.scrippetsWatchList.helpers({

	getAssignedScripts: function() {

		//console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "scrippets.scrippetID": this._id}, {sort: ["deadline", "asc"]});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "scrippets.scrippetID": this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	}

});

Template.scrippetsWatchList.events({
	'click .assign-scrippet-link': function(e) {
		e.preventDefault();
		$('input[id=hdnScrippetID]').val(this._id);
		return true;

	}
});
