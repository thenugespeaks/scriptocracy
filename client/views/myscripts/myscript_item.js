

Template.myScriptItem.helpers({
	ownOpp: function() {
		return this.userId == Meteor.userId();
	},
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	setScriptID: function(scriptId) {
		console.log("setScriptID = " + scriptId);
		return scriptId;
	},
	getOppID: function(scriptId) {

		//var opp = Opportunities.find({_id: this.oppID});
		//var opp = Opportunities.find({_id: this.oppID}, {sort: [["deadline", "desc"]]});
		//Session.set("scriptId", scriptId);
		//console.log("what is scriptId = " + Session.get("scriptId"));
		
		/*
		var oppItem = {

			title: opp.title,
			deadline: opp.deadline,
			dateStarted: opp.dateStarted,
			category: opp.category,
			scriptId: scriptId
		};
		*/


		return Opportunities.find({_id: this.oppID}, {sort: [["deadline", "desc"]]});
			
		//return oppItem;
	},
	getOppTitle: function() {
		var opps = Opportunities.find({_id: this.oppID}).fetch();
		return opps;
	},
	compare: function(v1, v2) {
		//console.log("inside compare() v1 = " + v1 + " v2 = " + v2);

		if (v1 == v2){
			return true;	
		} 
		else return false;

	},
	styleStatus: function(oppStatus, myScriptID) {

		//var myScriptID = Session.get('myScriptID');
		var myScriptID = myScriptID;

		//console.log("styleStatus() oppStatus = " + oppStatus + " oppID=" + this.oppID + " scriptID = " + myScriptID);
		var statusText = "";
		var statusID = myScriptID + "-" + this.oppID;
		var btnGroupHTML = "<div class='btn-group'>" + 
			"<button data-toggle='dropdown' class='btn btn-default dropdown-toggle' style='line-height: 8px;'>" + 
			"<span class='caret'></span></button>";
		
		var btnOptionsHTML =  "<ul class='dropdown-menu'>" + 
			"<li><a href='#' id='"+statusID+"-Watching' class='statusID' name='statusID'>" + 
				"<span class='label'>Watching</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Accepted' class='statusID' name='statusID'>" + 
				"<span class='label label-success'>Accepted</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Sent' class='statusID' name='statusID'>" + 
				"<span class='label label-info'>Sent</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Rejected' class='statusID' name='statusID'>" + 
				"<span class='label label-important'>Rejected</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Ongoing' class='statusID' name='statusID'>" + 
				"<span class='label label-warning'>Ongoing</a></span></li></ul></div>";

		if (oppStatus == "Watching"){
			statusText = "<span class='label' id='script-status'>" + oppStatus + "</span>";
			//statusText = "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle'>" + oppStatus + " <span class='caret'></span></button>";
			
		}
		if (oppStatus == "Accepted"){
			statusText = "<span class='label label-success' id='script-status'>" + oppStatus + "</span>";
		}
		if (oppStatus == "Sent"){
			statusText = "<span class='label label-info' id='script-status'>" + oppStatus + "</span>";
		}
		if (oppStatus == "Rejected"){
			statusText = "<span class='label label-important' id='script-status'>" + oppStatus + "</span>";
		}
		if (oppStatus == "Ongoing"){
			statusText = "<span class='label label-warning' id='script-status'>" + oppStatus + "</span>";
		}
		
		//console.log("styleStatus() " + statusText);

		return btnGroupHTML + statusText + btnOptionsHTML;

	},
	watchClass: function() {
	var userId = Meteor.userId();
	if (userId && !_.include(this.watchers, userId)) {
		return 'btn -primary watchable';
	} else {
		return 'disabled';
	}
}

});

Template.myScriptItem.events({
	'click .statusID': function(e) {
		e.preventDefault();
		//console.log("statusID click val " + e.currentTarget.text);
		Meteor.call('changeStatus', e.currentTarget.id, e.currentTarget.text);
		return true;
		
	},
	'click .delete-opportunity-link': function(e) {
		e.preventDefault();
		//console.log("delete-opportunity-link click id = " + e.currentTarget.id);
		
		$('input[id=hdnOppScriptID]').val(e.currentTarget.id);

		var params = e.currentTarget.id.split('-');
		var oppID = params[0];
		var myScriptId = params[1];		

		//console.log("oppID = " + oppID + " | scriptID = " + myScriptId);

		var opp = Opportunities.findOne({_id: oppID});
		var myScript = MyScripts.findOne({_id: myScriptId});

		//console.log('Delete ' + opp.title + ' from ' + myScript.title + '?');

		$('#modal-message').html('<b>' + opp.title + '</b> from <b>' + myScript.title + '?</b>');
		return true;
		
	}   
});

