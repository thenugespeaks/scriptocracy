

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
		return Opportunities.find({_id: this.oppID}).fetch();
	},
	getOppTitle: function() {
		var opps = Opportunities.find({_id: this.oppID}).fetch();
		return opps;
	},
	timeAgo: function(datetime){
		if (moment) {
			return moment(datetime).startOf('day').fromNow();
		}
		else {
			return datetime;
		}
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

