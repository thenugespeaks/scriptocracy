Template.actorWatchList.helpers({
	getAssignedScripts: function() {

		var assignedScripts = ActorRoles.find({userID: Meteor.userId(), actorID: this._id},{fields: {scriptID: 1}}).fetch();
		var arrDistinctScriptIDs = null;
		var scriptTitle = '';
		var assignedScriptsDiv = '';

		if (assignedScripts.length > 0){

			arrDistinctScriptIDs = eliminateDupeScriptIds(assignedScripts);

			for (i=0; i< arrDistinctScriptIDs.length; i++){

				scriptTitle = MyScripts.findOne({_id: arrDistinctScriptIDs[i]}).title;
				assignedScriptsDiv = assignedScriptsDiv + '<a href="../roles/'+arrDistinctScriptIDs[i]+'"><span class="badge badge-warning">'+scriptTitle+'</span></a>';
			}
		};

		return new Handlebars.SafeString(assignedScriptsDiv);
	},
	getAssignedScripts2: function() {

		var assignedScripts = ActorRoles.find({userID: Meteor.userId(), actorID: this._id},{fields: {scriptID: 1}}).fetch();
		var arrDistinctScriptIDs = null;
		var scriptTitle = '';
		var assignedScriptsDiv = '';

		if (assignedScripts.length > 0){

			arrDistinctScriptIDs = eliminateDupeScriptIds(assignedScripts);

			for (i=0; i< arrDistinctScriptIDs.length; i++){
				if (arrDistinctScriptIDs[i] != null && arrDistinctScriptIDs[i] != "null"){
					scriptTitle = MyScripts.findOne({_id: arrDistinctScriptIDs[i]}).title;
					assignedScriptsDiv = assignedScriptsDiv + '<a href="/myscripts/casting/roles/'+arrDistinctScriptIDs[i]+'"><span class="badge badge-warning badge-script">'+scriptTitle+'</span></a>';
				}
			}
		};
		return new Handlebars.SafeString(assignedScriptsDiv);
	},
	hasAssignedScripts: function() {

		var numScripts = ActorRoles.find({userID: Meteor.userId(), actorID: this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for actor " + this._id);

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
		Session.set('selectedScriptId','-1');

		$('input[id=hdnActorID]').val(this._id);
		return true;

	}
});
