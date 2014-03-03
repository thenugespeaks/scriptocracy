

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
		
		var opps = Opportunities.find({title: {}, _id: this.oppID});
		console.log("getOppID() = " + opps);
		return Opportunities.find({title: {}, _id: this.oppID});
	},
	getOppTitle: function() {
		var opps = Opportunities.find({title: {}, _id: this.oppID});
		return opps;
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

