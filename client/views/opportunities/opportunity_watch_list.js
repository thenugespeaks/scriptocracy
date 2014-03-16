Template.opportunityWatchList.helpers({
	
	/*opportunityWatchList: function(){
		
			return Opportunities.find({
				watchers: this._id
			});

	}
*/
	getAssignedScripts: function() {
		//console.log("insided getAssignedScripts");
		//console.log("Meteor user id = " + Meteor.userId());
		//console.log("oppID = " + this._id);
		//console.log("getAssignedScripts: " + MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count());
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id});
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
		console.log("assign-script-link click id" + this._id);
		
		$('input[id=hdnOppID]').val(this._id);

		//now close the dialog box
		$('modal-dialog').dialog( "close" );
	}
});

