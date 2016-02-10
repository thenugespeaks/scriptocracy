Template.actorWatchList.helpers({

	getAssignedScripts: function() {

		console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "actors.actorID": this._id}, {sort: ["actorStatus", "asc"]});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "actors.actorID": this._id}).count();
		console.log("hasAssigned numScripts = " + numScripts + "for actor " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	}

});

Template.actorWatchList.events({
	'click .assign-script-link': function(e) {
		e.preventDefault();
		console.log("assign-script-link click id" + this._id);

		$('input[id=hdnActorID]').val(this._id);
		return true;

	}
});
