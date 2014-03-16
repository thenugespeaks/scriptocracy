

Template.myScriptItem.helpers({
	ownOpp: function() {
		return this.userId == Meteor.userId();
	},
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	getOppID: function() {
		
		var opps = Opportunities.find({_id: this.oppID}).count();
		console.log("getOppID() = " + opps);
		return Opportunities.find({_id: this.oppID}, {sort: [["deadline", "desc"]]});
	},
	getOppTitle: function() {
		var opps = Opportunities.find({_id: this.oppID}).fetch();
		return opps;
	},
	compare: function(v1, v2) {
		console.log("inside compare() v1 = " + v1 + " v2 = " + v2);

		if (v1 == v2){
			return true;	
		} 
		else return false;

	},
	styleStatus: function(oppStatus, myScriptID) {

		//var myScriptID = Session.get('myScriptID');
		var myScriptID = myScriptID;

		console.log("styleStatus() oppStatus = " + oppStatus + " oppID=" + this.oppID + " scriptID = " + myScriptID);
		var statusText = "";
		var statusID = myScriptID + "-" + this.oppID;
		var btnGroupHTML = "<div class='btn-group'>" + 
			"<button data-toggle='dropdown' class='btn btn-default dropdown-toggle' style='line-height: 8px;'>" + 
			"<span class='caret'></span></button>";
		
		var btnOptionsHTML =  "<ul class='dropdown-menu'>" + 
			"<li><a href='#' id='"+statusID+"-Watching' class='statusID' name='statusID'>" + 
				"<span class='label label-default'>Watching</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Accepted' class='statusID' name='statusID'>" + 
				"<span class='label label-success'>Accepted</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Sent' class='statusID' name='statusID'>" + 
				"<span class='label label-primary'>Sent</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Rejected' class='statusID' name='statusID'>" + 
				"<span class='label label-danger'>Rejected</span></a></li>" + 
			"<li><a href='#' id='"+statusID+"-Ongoing' class='statusID' name='statusID'>" + 
				"<span class='label label-warning'>Ongoing</a></span></li></ul></div>";

		if (oppStatus == "Watching"){
			statusText = "<span class='label label-default' id='script-status'>" + oppStatus + "</span>";
			//statusText = "<button data-toggle='dropdown' class='btn btn-default dropdown-toggle'>" + oppStatus + " <span class='caret'></span></button>";
			
		}
		if (oppStatus == "Accepted"){
			statusText = "<span class='label label-success' id='script-status'>" + oppStatus + "</span>";
		}
		if (oppStatus == "Sent"){
			statusText = "<span class='label label-primary' id='script-status'>" + oppStatus + "</span>";
		}
		if (oppStatus == "Rejected"){
			statusText = "<span class='label label-danger' id='script-status'>" + oppStatus + "</span>";
		}
		if (oppStatus == "Ongoing"){
			statusText = "<span class='label label-warning' id='script-status'>" + oppStatus + "</span>";
		}
		
		//console.log("styleStatus() " + statusText);

		return btnGroupHTML + statusText + btnOptionsHTML;

	},
	settings: function () {
        //return { fields: ['title', 'type', 'details'] };
        return { 
        		fields: [
						    { key: 'title', label: 'Ttile', fn: function (title, userId) { 
						    		return new Handlebars.SafeString('<a href="'+userId+'">'+title+'</a>'); } 
						    },
						    { key: 'deadline', label: 'Deadline' }
						] 
			};
    	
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
		console.log("statusID click val " + e.currentTarget.text);
		Meteor.call('changeStatus', e.currentTarget.id, e.currentTarget.text);
		
	}
});

